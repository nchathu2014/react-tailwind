export function Button({buttonText="Search Me"}){
    return(
        <button className="mt-4 px-3 py-3 bg-blue-950 rounded text-white hover:bg-blue-600 cursor-pointer">
          {buttonText}
        </button>
    )
}