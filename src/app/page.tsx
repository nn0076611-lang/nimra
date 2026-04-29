import Image from "next/image";

export default function Home() {
  return (
    <div className="text-center">
      <Image
        src="/profile.jpg"
        alt="Profile"
        width={150}
        height={150}
        className="rounded-full mx-auto mb-4"
      />

      <h1 className="text-3xl font-bold mb-2">Hi, I'm a Developer</h1>
      <p className="mb-6">I build modern web applications.</p>

      <h2 className="text-2xl font-semibold mb-4">Projects</h2>

      <div className="grid md:grid-cols-2 gap-4">
        <div className="bg-gray-800 p-4 rounded">
          <h3 className="font-bold">Project One</h3>
          <p>Next.js based app</p>
        </div>

        <div className="bg-gray-800 p-4 rounded">
          <h3 className="font-bold">Project Two</h3>
          <p>Full stack project</p>
        </div>
      </div>
    </div>
  );
}