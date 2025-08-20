import Link from "next/link";

export default function Navbar() {
  return (
    <nav>
        <ul className="flex bg-slate-950 text-white justify-between h-32 items-center px-16 font-bold text-lg">
            <li>
                <Link href={'/'}>Home</Link>
            </li>
            <li>
                <Link href={'/about'}>About</Link>
            </li>
            <li>
                <Link href={'/contact'}>Contact</Link>
            </li>
            <li>
                <Link href={'/dashboard'}>Dashboard</Link>
            </li>
        </ul>
    </nav>
  )
}