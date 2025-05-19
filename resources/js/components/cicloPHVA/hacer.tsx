

import { Link } from "@inertiajs/react";

export default function Hacer() {

    return (

        <Link href="/dashboard/ciclophva/hacer" >
            <div className='h-[140px] w-[143px] bg-[#2563EB] text-white flex justify-center items-center rounded-se-[60px] hover:text-lg cursor-pointer transition-all ease-out duration-200'>
                <p className="font-medium">Hacer</p>
            </div>
        </Link>

    );
}
