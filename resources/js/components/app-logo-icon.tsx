import { SVGAttributes } from 'react';

export default function AppLogoIcon(props: SVGAttributes<SVGElement>) {
    return (
        <svg {...props} viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M12 2C12 2 6.5 3.5 6.5 8V13C6.5 17.5 12 21 12 21C12 21 17.5 17.5 17.5 13V8C17.5 3.5 12 2 12 2ZM15 11H13V13C13 13.55 12.55 14 12 14C11.45 14 11 13.55 11 13V11H9C8.45 11 8 10.55 8 10C8 9.45 8.45 9 9 9H11V7C11 6.45 11.45 6 12 6C12.55 6 13 6.45 13 7V9H15C15.55 9 16 9.45 16 10C16 10.55 15.55 11 15 11Z"
            />
        </svg>
    );
}
