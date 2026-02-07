import { House, Layers2,  MonitorPlay, CircleUser } from "lucide-react";



const Sidebar = ({ expanded }: { expanded: boolean }) => {



    return (
        <div className={`
            ${expanded ? 'w-64' : 'w-16'}
            bg-[#0f0f0f]
            h-[calc(100vh-64px)]
            fixed
            top-16
            left-0
            z-40
            overflow-hidden
        `}>
            <ul>
                <li className="p-4 flex justify-center hover:bg-white/10 cursor-pointer">
                    <House color="white" size={24} />
                </li>

                <li className="p-4 flex justify-center hover:bg-white/10 cursor-pointer">
                    <Layers2 color="white" size={24} />
                </li>

                <li className="p-4 hover:bg-white/10 cursor-pointer text-white text-sm text-center">
                    <MonitorPlay color="white" size={24} />
                </li>

                <li className="p-4 hover:bg-white/10 cursor-pointer text-white text-sm text-center">
                    <CircleUser color="white" size={24} />
                </li>
            </ul>
        </div>
    );
};

export default Sidebar;
