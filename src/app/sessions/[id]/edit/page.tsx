
import { getSessionById } from '@/lib/data';
import { notFound } from 'next/navigation';
import { SessionForm } from '../../session-form';

export default function EditSessionPage({ params }: { params: { id: string } }) {
  const session = getSessionById(params.id);

  if (!session) {
    notFound();
  }

  return <SessionForm session={session} />;
}
