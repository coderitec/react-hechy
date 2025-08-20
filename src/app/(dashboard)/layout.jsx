import Link from "next/link";

export default function DashboardLayout({children}) {
  return (
    <div>
        <nav>
            <ul className="flex justify-end text-lg gap-x-4 items-center bg-gray-800 text-white p-4">
                <li><Link href="/signup">Sign Up</Link></li>
                <li><Link href="/login">Log In</Link></li>
            </ul>
        </nav>
        {children}
    </div>
  )
}