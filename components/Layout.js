export default function Layout({ children }){
  return (
    <div className="min-h-screen flex flex-col">
      <header className="p-4 border-b border-gray-800">
        <div className="max-w-5xl mx-auto flex justify-between items-center">
          <h1 className="text-xl font-semibold">Rehearse in Real Time</h1>
          <nav className="space-x-4 text-sm text-gray-300">
            <a href="/">Home</a>
            <a href="/dashboard">Dashboard</a>
          </nav>
        </div>
      </header>
      <main className="flex-1 max-w-5xl mx-auto w-full p-6">{children}</main>
      <footer className="p-4 text-sm text-gray-500 text-center border-t border-gray-800">MIT • Rehearse in Real Time</footer>
    </div>
  )
}