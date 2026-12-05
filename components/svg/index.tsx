import { cn } from "@/lib/utils"

export const IconX = () => {
    return <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="icon icon-tabler icons-tabler-outline icon-tabler-brand-x dark:text-neutral-300 cursor-pointer ">
        <path stroke="none" d="M0 0h24v24H0z" fill="none" />
        <path d="M4 4l11.733 16h4.267l-11.733 -16l-4.267 0" />
        <path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772" />
    </svg>
}

export const IconLinkdine = () => {
    return <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="icon icon-tabler icons-tabler-outline icon-tabler-brand-linkedin dark:text-neutral-300 cursor-pointer ">
        <path stroke="none" d="M0 0h24v24H0z" fill="none" />
        <path d="M8 11v5" />
        <path d="M8 8v.01" />
        <path d="M12 16v-5" />
        <path d="M16 16v-3a2 2 0 1 0 -4 0" />
        <path d="M3 7a4 4 0 0 1 4 -4h10a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-10a4 4 0 0 1 -4 -4l0 -10" />
    </svg>
}

export const IconGithub = ({ className }: { className?: string }) => {
    return <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className={cn(
        `icon icon-tabler icons-tabler-outline icon-tabler-brand-github dark:text-neutral-300 cursor-pointer `,
        className
    )}>
        <path stroke="none" d="M0 0h24v24H0z" fill="none" />
        <path d="M9 19c-4.3 1.4 -4.3 -2.5 -6 -3m12 5v-3.5c0 -1 .1 -1.4 -.5 -2c2.8 -.3 5.5 -1.4 5.5 -6a4.6 4.6 0 0 0 -1.3 -3.2a4.2 4.2 0 0 0 -.1 -3.2s-1.1 -.3 -3.5 1.3a12.3 12.3 0 0 0 -6.2 0c-2.4 -1.6 -3.5 -1.3 -3.5 -1.3a4.2 4.2 0 0 0 -.1 3.2a4.6 4.6 0 0 0 -1.3 3.2c0 4.6 2.7 5.7 5.5 6c-.6 .6 -.6 1.2 -.5 2v3.5" />
    </svg>
}

export const IconGoogle = ({ className }: { className?: string }) => {
    return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" fill="#FBBC05" />
            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335" />
        </svg>
    )
}


export const VideoIcon = ({ className }: { className?: string }) => {
    return <svg
        height="24"
        width="24"
        xmlns="http://www.w3.org/2000/svg"
        className={cn("yLKXEe Q6yead L1hHpb ", className)}
        viewBox="3 3 18 18"
        fill="none"
    >
        <title>Video</title>
        <g>
            <rect x="2" y="4" width="20" height="16" rx="3" fill="#FC413D" />
            <path
                d="M4.72361 7.44721L3 4H6L7.6382 7.27639C7.80442 7.60884 7.56267 8 7.19098 8H5.61803C5.23926 8 4.893 7.786 4.72361 7.44721Z"
                fill="white"
            />
            <path
                d="M10.7236 7.44721L9 4H12L13.6382 7.27639C13.8044 7.60884 13.5627 8 13.191 8H11.618C11.2393 8 10.893 7.786 10.7236 7.44721Z"
                fill="white"
            />
            <path
                d="M16.7236 7.44721L15 4H18L19.6382 7.27639C19.8044 7.60884 19.5627 8 19.191 8H17.618C17.2393 8 16.893 7.786 16.7236 7.44721Z"
                fill="white"
            />
        </g>
    </svg>
}


export const ImageIcon = ({ className }: { className?: string }) => {
    return <svg
        height="24"
        width="24"
        xmlns="http://www.w3.org/2000/svg"
        className={cn("yLKXEe Q6yead L1hHpb", className)}
        viewBox="3 3 18 18"
        fill="none"
    >

        <g>
            <rect x="3" y="3" width="18" height="18" rx="3" fill="#FC413D" />
            <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M7.71462 14.4812C8.10668 13.9771 8.86431 13.9646 9.27272 14.4556L10.9778 16.505L13.6741 13.0345C14.0787 12.5136 14.868 12.5203 15.2637 13.048L18.3778 17.2C18.625 17.5296 18.3898 18 17.9778 18H6.00007C5.584 18 5.34995 17.5215 5.6054 17.193L7.71462 14.4812Z"
                fill="white"
            />
        </g>
    </svg>
}


export const DocumentIcon = ({ className }: { className?: string }) => {
    return <svg width="24" height="24" viewBox="0 0 192 192" fill="none" className={className} >
        <mask id="mask0_37242_8762" maskUnits="userSpaceOnUse" x="32" y="8" width="128" height="176">
            <path d="M130.334 184L61.6 184C52.6565 184 48.1848 184 44.6375 182.596C39.5029 180.563 35.4374 176.497 33.4045 171.362C32 167.815 32 163.343 32 154.4L32 37.6C32 28.6565 32 24.1848 33.4045 20.6375C35.4374 15.5029 39.5029 11.4374 44.6375 9.40447C48.1848 8 52.6565 8 61.6 8L100 8L154.793 62.7933L154.793 62.7934C156.454 64.4543 157.285 65.2848 157.923 66.2239C158.845 67.5811 159.479 69.1131 159.785 70.725C159.997 71.8404 159.997 73.0264 159.995 75.3985C159.96 124.317 159.938 124.799 159.937 154.366C159.937 163.332 159.937 167.816 158.532 171.363C156.499 176.498 152.434 180.562 147.299 182.596C143.752 184 139.279 184 130.334 184Z" fill="#3186FF" />
        </mask>
        <g mask="url(#mask0_37242_8762)">
            <path d="M159.94 184L31.9999 184L31.9999 8.00001L99.9999 8L159.999 68L159.94 184Z" fill="#3186FF" />
            <g filter="url(#filter0_f_37242_8762)">
                <path d="M43 192H149V70.2271V20H43V192Z" fill="url(#paint0_linear_37242_8762)" />
            </g>
        </g>
        <path d="M154.995 62.9951C152.489 61.1143 149.375 60 146 60H112.8C105.731 60 100 54.2692 100 47.2002V8L154.995 62.9951Z" fill="#76BBFF" />
        <rect x="64.001" y="114" width="64" height="12" rx="6" fill="white" />
        <rect x="64.001" y="143" width="48" height="12" rx="6" fill="white" />
        <defs>
            <filter id="filter0_f_37242_8762" x="31" y="8" width="130" height="196" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
                <feFlood floodOpacity="0" result="BackgroundImageFix" />
                <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
                <feGaussianBlur stdDeviation="6" result="effect1_foregroundBlur_37242_8762" />
            </filter>
            <linearGradient id="paint0_linear_37242_8762" x1="96" y1="59.2839" x2="54.6124" y2="171.338" gradientUnits="userSpaceOnUse">
                <stop offset="0.33" stopColor="#3186FF" />
                <stop offset="1" stopColor="#A9A8FF" />
            </linearGradient>
        </defs>
    </svg>

}


export const UserIconSvg = () => {
    return <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24" className="size-5 text-neutral-500 dark:text-neutral-400"><path stroke="currentColor" stroke-linecap="round" stroke-width="2" d="M12 2h.01"></path><path stroke="currentColor" stroke-linecap="round" stroke-width="2" d="M15.826 2.761h.01"></path><path stroke="currentColor" stroke-linecap="round" stroke-width="2" d="M8.17 2.761h.01"></path><path stroke="currentColor" stroke-linecap="round" stroke-width="2" d="M19.065 4.924h.01"></path><path stroke="currentColor" stroke-linecap="round" stroke-width="2" d="M4.929 4.924h.01"></path><path stroke="currentColor" stroke-linecap="round" stroke-width="2" d="M21.226 8.154h.01"></path><path stroke="currentColor" stroke-linecap="round" stroke-width="2" d="M2.757 8.154h.01"></path><path stroke="currentColor" stroke-linecap="round" stroke-width="2" d="M22 12h.01"></path><path stroke="currentColor" stroke-linecap="round" stroke-width="2" d="M2 12h.01"></path><path stroke="currentColor" stroke-linecap="round" stroke-width="2" d="M21.22 15.872h.01"></path><path stroke="currentColor" stroke-linecap="round" stroke-width="2" d="M2.767 15.872h.01"></path><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"></path><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.5 16h-7c-1.867 0-3.392 1.393-3.494 3.147A9.97 9.97 0 0 0 12 22a9.97 9.97 0 0 0 6.994-2.853C18.893 17.393 17.368 16 15.5 16Z"></path></svg>
}

export const DoneIconSvg = () => {
    return <svg className="icon icon--done" aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M19.23 21.5a20.589 20.589 0 0 0-14.46 0m15.172-3.793L22.425 6.94c.143-.616-.61-1.034-1.058-.587-2.555 2.556-6.89 1.666-8.232-1.69l-.765-1.912a.4.4 0 0 0-.742 0l-.765 1.912C9.522 8.02 5.186 8.91 2.631 6.353c-.447-.447-1.2-.03-1.058.587l2.485 10.767a22.617 22.617 0 0 1 15.884 0Z" fill="currentcolor" stroke="currentcolor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"></path></svg>
}


