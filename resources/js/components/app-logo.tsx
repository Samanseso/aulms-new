import aulogo from '../../../public/assets/images/aulogo.png';

export default function AppLogo() {
    return (
        <>
            <div className="text-sidebar-primary-foreground flex aspect-square size-8 items-center justify-center">
                <img src={aulogo} alt="aulumni logo" />
            </div>
            <div className="ml-1 grid flex-1 text-left text-sm">
                <span className="mb-0.5 truncate text-2xl leading-tight font-semibold text-white">aulms</span>
            </div>
        </>
    );
}
