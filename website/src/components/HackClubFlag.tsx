// Official Hack Club flag (from the branding guidelines). Waves on hover via
// the .hc-flag animation in index.css. Pass positioning/size via className.
export default function HackClubFlag({ className = "" }: { className?: string }) {
    return (
        <a href="https://hackclub.com/" className={`hc-flag ${className}`}>
            <img
                src="https://assets.hackclub.com/flag-orpheus-top.svg"
                alt="Hack Club"
                className="w-full border-0"
            />
        </a>
    );
}
