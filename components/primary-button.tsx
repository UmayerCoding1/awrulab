import { cn } from '@/lib/utils';
import React from 'react';

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
    showShadow?: boolean;
    variant?: "primary" | "outline" | "destructive";
    className?: string;
    childBtnStyleClass?: string
};


const btnStyle = `text-shadow-xs leading-none transition-transform duration-100  tracking-wide text-shadow-neutral-300/30 dark:text-shadow-neutral-600/30 font-medium text-sm text-center`


export const PrimaryButton = ({ children, className, showShadow = false, variant = "primary", childBtnStyleClass, ...props }: ButtonProps) => {
    const childrenArray = React.Children.toArray(children);
    const hasIcon = childrenArray.length > 1;

    return (
        <div className={cn(
            "w-fit h-12 min-h-12 max-h-12  p-0.5 rounded-[0.8rem] cursor-pointer transition-all duration-300 group flex items-center gap-2 group justify-center",
            variant === "primary" && "bg-primary border border-primary/10 dark:border-primary/10 text-white",
            variant === "outline" && "bg-transparent border border-neutral-300 text-neutral-900 hover:bg-neutral-100 hover:border-neutral-400 dark:border-neutral-700 dark:text-neutral-100 dark:hover:bg-neutral-800 dark:hover:border-neutral-600",
            variant === "destructive" && "bg-red-500/90 dark:bg-red-500/90  border-red-800 dark:border-red-800 text-white dark:text-white",
            showShadow && variant !== 'outline' && variant !== 'destructive' && " shadow-[0_20px_40px_rgba(0,0,0,0.3)] dark:shadow-[0_20px_40px_rgba(255,255,255,0.3)] shadow-neutral-700/70",
            className
        )}>
            <button className={cn(
                'w-full h-full bg-white/10 backdrop-blur-2xl rounded-[0.8rem] px-5 group-hover:bg-white/20 group-hover:cursor-pointer  border-[1.5px] border-white/20 hover:border-white/30',
                childBtnStyleClass
            )} {...props}>

                {hasIcon ? <div className='flex items-center justify-center gap-2'>
                    <p className={btnStyle}>{childrenArray[0]}</p>
                    {childrenArray.slice(1)}
                </div> : <>
                    <p className={btnStyle}>{children}</p>
                </>}
            </button>
        </div>
    )
}
