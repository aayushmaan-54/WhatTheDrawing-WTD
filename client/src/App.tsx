import { Footer } from './components';
import { AvatarSelector } from './components/avatar-selector';

export default function App() {
  return (
    <>
      <main className="antialiased min-h-screen w-full bg-[url(/paper-textrue.png)] bg-paper font-doodle text-ink flex flex-col">

        <div className="flex-1 flex flex-col items-center">
          <h1 className='text-6xl font-bold font-londrina-shadow mt-10'>
            What The Drawing -
            <span className='text-red-500'>W</span><span className='text-yellow-500'>T</span><span className='text-blue-500'>D</span><span className='text-green-500'>!</span><span className='text-purple-500'>?</span>
          </h1>

          <div className='doodle-border-lg w-[90vw] sm:w-[70vw] md:w-[55vw] lg:w-[40vw] max-w-lg mx-auto p-6 mt-14'>
            <AvatarSelector />

            <div className='flex flex-col gap-2 mt-4'>
              <input
                type="text"
                placeholder='Enter your name'
                className='doodle-input font-semibold w-full px-2 py-1 text-lg'
              />
              <button className='doodle-btn-primary w-full py-2'>Play</button>
              <button className='doodle-btn-secondary w-full py-2'>Create Room</button>
            </div>
          </div>
        </div>

        <Footer />
      </main >
    </>
  );
}
