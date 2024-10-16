import { Link } from "@inertiajs/react";




export default function Actuar() {

    return (
        <Link href="/dashboard/ciclophva/actuar">
            <div className='h-[140px] w-[143px] bg-[#CFF7D3] flex justify-center items-center rounded-bl-[60px] hover:text-lg cursor-pointer transition-all ease-out duration-200'>
                <p className="font-medium">Actuar</p>
            </div>
        </Link>
    );
}
