import Link from "next/link";

export default function Home() {
	return (
		<main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
			<div className="bg-white shadow-2xl rounded-2xl p-10 max-w-xl w-full text-center">
				<h1 className="text-4xl font-extrabold text-gray-800 mb-8">
				Virit Assessment
				</h1>
				<div className="grid gap-6">
					<Link href="/task-one">
						<div className="group cursor-pointer rounded-xl p-6 bg-gradient-to-r from-blue-500 to-blue-700 text-white shadow-lg hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-300">
							<h2 className="text-xl font-semibold">Task 1</h2>
							<p className="text-sm opacity-80 group-hover:opacity-100">
								UI Design Task
							</p>
						</div>
					</Link>

					<Link href="/task-two">
						<div className="group cursor-pointer rounded-xl p-6 bg-gradient-to-r from-purple-500 to-indigo-600 text-white shadow-lg hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-300">
							<h2 className="text-xl font-semibold">Task 2</h2>
							<p className="text-sm opacity-80 group-hover:opacity-100">
								UI Implementation
							</p>
						</div>
					</Link>

					<Link href="/user-dashboard">
						<div className="group cursor-pointer rounded-xl p-6 bg-gradient-to-r from-green-500 to-emerald-600 text-white shadow-lg hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-300">
							<h2 className="text-xl font-semibold">Task 3</h2>
							<p className="text-sm opacity-80 group-hover:opacity-100">
								User Dashboard
							</p>
						</div>
					</Link>
				</div>
			</div>
		</main>
	);
}
