const Button = ({title}) => {
  return (
    <button className="bg-background-lightgreen py-2 px-6 rounded-lg cursor-pointer duration-300 hover:bg-background-darkgreen">
        {title}
    </button>
  )
}

export default Button