import background from "../assets/images/background.png"

const ImageSection = () => {
  return (
    <div className="center-container border-x border-t border-border-black">
      <div className="py-7">
        <img className="rounded-[15px] w-full h-auto" src={background} alt="hero-img" />
      </div>
    </div>
  )
}

export default ImageSection