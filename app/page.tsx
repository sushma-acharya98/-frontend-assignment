import Link from "next/link";

export default function Home() {
  return (
      <main className="flex min-h-screen flex-col items-center justify-between p-24">
        <div className="intro flex flex-col items-center justify-center">
          <h1 className="text-3xl font-bold mb-10">Virit Assessment</h1>
          <div className="flex gap-6">
            <Link href="/task-one">
              <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">Task1-UI</button>
            </Link>
            <Link href="/task-two">
              <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">Task2-UI</button>
            </Link>
            <Link href="/user-dashboard">
              <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">Task3 - User Dashboard</button>
            </Link>
          </div>
        </div>
      </main>
  );
}
