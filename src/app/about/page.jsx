import Image from 'next/image'
import ice from '../files/water.jpg'

export default function About() {
  return (
    <div>
        <h1>About React</h1>
    <Image src={ice} alt='lady in ice' width={700} height={600} />
    </div>
  )
}
