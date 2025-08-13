interface ButtonProps {
    variant: "primary" | "secondary";
    size?: "sm" | "md" | "lg";
    fullWidth ?: boolean;
    children : React.ReactNode;
}
function Button(props: ButtonProps){
    const{variant, size="md", fullWidth = false, children} = props;
    const variantClasses = (() => {
        switch (variant){
            case "primary":
                return "bg-black text-white uppercase hover:bg-gray-300 text-black px-2";
            case "secondary":
                return "bg-gray-100 text-black hover:bg-gray-300";
            default:
                return "bg-black text-white"
        }
    })();
    const sizeClasses = (() => {
        switch (size) {
            case "sm":
                return "px-2 py-2 text-sm";
            case "md":
                return "px-4 py-2 text-base";
            case "lg":
                return "px-6 py-2 text-lg";
            default:
                return "px-4 py-2 text-base"
        }
    })();
    const widthClasses = fullWidth ? 'w-full' : '';
    const baseClasses = 'font-medium focus:outline-none focus:ring-2 focus:ring-offset-2 transition-colors hover:cursor-pointer';

     return (
      <button className={`${baseClasses} ${variantClasses} ${sizeClasses} ${widthClasses}`}>
        {children}
      </button>
    );
  }
  
  export default Button;

