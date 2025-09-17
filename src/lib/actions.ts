'use server';

import { z } from 'zod';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { intelligentTranscriptTagging } from '@/ai/flows/intelligent-transcript-tagging';
import type { IntelligentTranscriptTaggingOutput } from '@/ai/flows/intelligent-transcript-tagging';
import type { ApplicationStatus } from './definitions';
import { updateApplicationStatus as updateStatus } from './data';
import { login as apiLogin, getTokenStatus } from '@/services/auth.api';
import { getOrganisationDetails, getUserProfile } from '@/services/misc.api';

const loginSchema = z.object({
  email: z.string().min(1, { message: 'Username is required.' }),
  password: z.string().min(1, { message: 'Password is required.' }),
});

export type LoginState = {
  errors?: {
    email?: string[];
    password?: string[];
    server?: string[];
  };
  message?: string | null;
  userData?: any;
};

export async function login(prevState: LoginState, formData: FormData): Promise<LoginState> {
  const validatedFields = loginSchema.safeParse(
    Object.fromEntries(formData.entries())
  );

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Invalid fields. Failed to login.',
    };
  }

  const { email, password } = validatedFields.data;

  try {
    const loginResponse = await apiLogin(email, password);
    const token = loginResponse.token;

    if (!token) {
      return { message: 'Login failed: No token received.' };
    }

    // Set token in a secure, http-only cookie
    cookies().set('auth_token', token, { httpOnly: true, secure: process.env.NODE_ENV === 'production', maxAge: 60 * 60 * 24 * 7 });

    const tokenStatus = await getTokenStatus(token);
    if (!tokenStatus || !tokenStatus.orgRef?.id || !tokenStatus.userRef?.id) {
        return { message: 'Failed to verify token status.' };
    }
    
    const [orgDetails, userDetails] = await Promise.all([
        getOrganisationDetails(tokenStatus.orgRef.id, token),
        getUserProfile(tokenStatus.userRef.id, token)
    ]);

    const userData = {
        token: token,
        userId: tokenStatus.userRef.id,
        username: tokenStatus.username,
        orgRef: tokenStatus.orgRef,
        role: userDetails.type,
        name: userDetails.fullName,
        firstName: userDetails.firstName,
        lastName: userDetails.lastName,
        roles: userDetails.roles,
        email: userDetails.email,
        orgAccessKeyword: orgDetails.accessKeyword,
        sponsoredIpedsId: orgDetails.ipedsId,
        extraData: userDetails.extraData,
        logo: orgDetails.uiConfig.logoId,
        department: userDetails.extraData?.department,
    };
    
    return { message: 'Login successful', userData };

  } catch (error: any) {
    console.error('Login error:', error);
    return {
      message: error.message || 'An unexpected error occurred.',
    };
  }
}

export async function handleLoginSuccess() {
    redirect('/');
}

export async function revalidateSession(): Promise<{ userData: any | null }> {
    const token = cookies().get('auth_token')?.value;

    if (!token) {
        return { userData: null };
    }

    try {
        const tokenStatus = await getTokenStatus(token);
        if (!tokenStatus || !tokenStatus.orgRef?.id || !tokenStatus.userRef?.id) {
            // Clear cookie if token is invalid
            cookies().delete('auth_token');
            return { userData: null };
        }
        
        const [orgDetails, userDetails] = await Promise.all([
            getOrganisationDetails(tokenStatus.orgRef.id, token),
            getUserProfile(tokenStatus.userRef.id, token)
        ]);

        const userData = {
            token: token,
            userId: tokenStatus.userRef.id,
            username: tokenStatus.username,
            orgRef: tokenStatus.orgRef,
            role: userDetails.type,
            name: userDetails.fullName,
            firstName: userDetails.firstName,
            lastName: userDetails.lastName,
            roles: userDetails.roles,
            email: userDetails.email,
            orgAccessKeyword: orgDetails.accessKeyword,
            sponsoredIpedsId: orgDetails.ipedsId,
            extraData: userDetails.extraData,
            logo: orgDetails.uiConfig.logoId,
            department: userDetails.extraData?.department,
        };

        return { userData };
    } catch (error) {
        console.error("Session revalidation failed:", error);
        // Clear cookie if there's an error validating it
        cookies().delete('auth_token');
        return { userData: null };
    }
}


export async function logout() {
  cookies().delete('auth_token');
  redirect('/lyon/login');
}

export async function tagTranscript(studentName: string, studentEmail: string, applicationId: string, transcriptDataUri: string): Promise<IntelligentTranscriptTaggingOutput> {
  try {
    const result = await intelligentTranscriptTagging({
      studentName,
      studentEmail,
      applicationId,
      transcriptDataUri,
    });
    return result;
  } catch (error) {
    console.error('Error in transcript tagging AI flow:', error);
    throw new Error('Failed to tag transcript. Please try again.');
  }
}

export async function updateApplicationStatus(studentId: string, status: ApplicationStatus, currentPath: string) {
  try {
    updateStatus(studentId, status);
    revalidatePath(currentPath); // Revalidate the current page
    revalidatePath('/applications'); // Also revalidate other pages just in case
    revalidatePath('/registrar-review');
    revalidatePath('/faculty-review');
    revalidatePath('/finalized-applications');
    revalidatePath('/waitlist');
    revalidatePath('/denied');
    revalidatePath('/mapped-applications');
    return { success: true, message: `Student status updated to ${status}` };
  } catch (error) {
    console.error('Failed to update application status:', error);
    return { success: false, message: 'Failed to update status.' };
  }
}
