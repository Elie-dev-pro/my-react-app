import { FaLongArrowAltRight } from "react-icons/fa";

function Cardpayment({ name, image, imageUrl }) {
  return (
    <a
      className="group relative h-52 overflow-hidden rounded-lg bg-stone-100 sm:h-64"
      href="#products"
    >
      <img
        className="size-full object-cover transition duration-300 group-hover:scale-105"
        src={imageUrl( image, 700)}
        alt={`${name} shoes`}
        loading="lazy"
      />
      <span className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/60 to-transparent px-4 pb-4 pt-12 text-sm font-medium text-white">
        {name}
        <FaLongArrowAltRight size={17} />
      </span>
    </a>
  )
}

export default Cardpayment;
