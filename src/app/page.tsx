import { fetchGithubStars } from '@/lib/fetch-github-stars';

export default async function Home() {
  const stars = await fetchGithubStars();
  return (
    <>
      <section className='w-full h-screen flex flex-wrap place-content-center'>
        <img
          src='/assets/bg.svg'
          alt='bg'
          className='absolute inset-0 w-full h-screen object-cover z-0'
        />
        <p className='relative z-30 text-black'>Next.js has {stars} ⭐️</p>;
      </section>
    </>
  );
}
