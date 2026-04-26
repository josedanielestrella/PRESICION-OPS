import Link from "next/link";
import { IoIosList } from "react-icons/io";
import clsx from "clsx";
import LogoImg from '@/../public/Logo.png';
import Image from "next/image";
import book from "@/../public/book.png"

type Props = {
  hover?: boolean;
};

const Logo = ({ hover = false }: Props) => {
  return (
    <Link href="/" className="group flex items-center gap-2">
      <div className="flex items-center gap-2">
        <Image
          src={book}
          width={50}
          height={50}
          alt="Picture of the author"
          className="hover"
        />
        <span className="hidden text-sm font-semibold tracking-wide text-white sm:block">
          PRECISION OPS
        </span>
      </div>
    </Link>
  );
};

export default Logo;
