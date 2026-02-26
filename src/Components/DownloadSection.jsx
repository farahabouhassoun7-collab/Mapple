import Button from "../Components/Button"
const DownloadSection = () => {
  return (
    <div className="center-container border-x border-t border-border-black">
       <div className="flex px-8  flex-col md:flex-row justify-between items-center md:items-center pt-12 md:pt-24 pb-12 md:pb-22 gap-6">
         <h3 className="text-white text-2xl md:text-[38px] max-w-2xl text-center md:text-left">Get clean, modern template for your startup.</h3>
         <div className="w-full md:w-auto flex justify-center"><Button title={ "Download"}/></div>
       </div>
    </div>
  )
}

export default DownloadSection