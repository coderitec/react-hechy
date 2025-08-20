export default function Footer() {
  return (
    <footer className="h-60 flex items-center justify-center flex-col bg-slate-950 text-white">
        <p>&copy; {new Date().getFullYear()} Franc. All rights reserved</p>
    </footer>
  )
}