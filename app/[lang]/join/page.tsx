import { getDictionary } from '../dictionaries';
import JoinPageClient from '../components/JoinPageClient';

export default async function JoinPage() {
  const dict = await getDictionary();

  return <JoinPageClient dict={dict} />;
}