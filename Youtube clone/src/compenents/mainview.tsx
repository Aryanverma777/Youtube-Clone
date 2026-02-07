import Card from "./card";
import thumbnail from '../assets/thumbnail.png';
import channel from '../assets/channel.jpeg';


const MainView = ({ expanded }: { expanded: boolean }) => {
    return (
        <div
            className={`
                        grid gap-4 
                        grid-cols-1
                        sm:grid-cols-2
                        lg:grid-cols-3
                        pt-16   
                        pt-0
                        ${expanded ? 'ml-64' : 'ml-16'}
                        p-4
                        h-[calc(100vh-64px)]
                        overflow-y-auto
                        transition-all
                        duration-300
                        `}>
            <ul className="sticky top-0 z-40
                            flex flex-wrap
                            col-span-full
                            bg-[#0f0f0f]/50
                            backdrop-blur-lg
                            py-2 px-4">
                <li className="bg-[#202020] border border-gray-700 rounded-lg m-2"><button className="text-white p-2">All</button></li>
                <li className="bg-[#202020] border border-gray-700 rounded-lg m-2"><button className="text-white p-2">Music</button></li>
                <li className="bg-[#202020] border border-gray-700 rounded-lg m-2"><button className="text-white p-2">Apex Legends</button></li>
                <li className="bg-[#202020] border border-gray-700 rounded-lg m-2"><button className="text-white p-2">Anime</button></li>
                <li className="bg-[#202020] border border-gray-700 rounded-lg m-2"><button className="text-white p-2">Gaming</button></li>
                <li className="bg-[#202020] border border-gray-700 rounded-lg m-2"><button className="text-white p-2">Valorant</button></li>
                <li className="bg-[#202020] border border-gray-700 rounded-lg m-2"><button className="text-white p-2">Iot</button></li>
                <li className="bg-[#202020] border border-gray-700 rounded-lg m-2"><button className="text-white p-2">Live</button></li>
                <li className="bg-[#202020] border border-gray-700 rounded-lg m-2"><button className="text-white p-2">Titanfall</button></li>
                <li className="bg-[#202020] border border-gray-700 rounded-lg m-2"><button className="text-white p-2">T-series</button></li>

            </ul>
            <Card
                title="How to Build a YouTube Clone with React and Tailwind CSS"
                channel="Code with Ania Kubów"
                views={123456}
                timestamp="2 days ago"
                channelImage={channel}
                videoImage={thumbnail}
                timesold="2 days ago"
            />
            <Card
                title="How to Build a YouTube Clone with React and Tailwind CSS"
                channel="Code with Ania Kubów"
                views={123456}
                timestamp="2 days ago"
                channelImage={channel}
                videoImage={thumbnail}
                timesold="2 days ago"
            />
            <Card
                title="How to Build a YouTube Clone with React and Tailwind CSS"
                channel="Code with Ania Kubów"
                views={123456}
                timestamp="2 days ago"
                channelImage={channel}
                videoImage={thumbnail}
                timesold="2 days ago"
            />
            <Card
                title="How to Build a YouTube Clone with React and Tailwind CSS"
                channel="Code with Ania Kubów"
                views={123456}
                timestamp="2 days ago"
                channelImage={channel}
                videoImage={thumbnail}
                timesold="2 days ago"
            />
            <Card
                title="How to Build a YouTube Clone with React and Tailwind CSS"
                channel="Code with Ania Kubów"
                views={123456}
                timestamp="2 days ago"
                channelImage={channel}
                videoImage={thumbnail}
                timesold="2 days ago"
            />
            <Card
                title="How to Build a YouTube Clone with React and Tailwind CSS"
                channel="Code with Ania Kubów"
                views={123456}
                timestamp="2 days ago"
                channelImage={channel}
                videoImage={thumbnail}
                timesold="2 days ago"
            />
            <Card
                title="How to Build a YouTube Clone with React and Tailwind CSS"
                channel="Code with Ania Kubów"
                views={123456}
                timestamp="2 days ago"
                channelImage={channel}
                videoImage={thumbnail}
                timesold="2 days ago"
            />
            <Card
                title="How to Build a YouTube Clone with React and Tailwind CSS"
                channel="Code with Ania Kubów"
                views={123456}
                timestamp="2 days ago"
                channelImage={channel}
                videoImage={thumbnail}
                timesold="2 days ago"
            />
            <Card
                title="How to Build a YouTube Clone with React and Tailwind CSS"
                channel="Code with Ania Kubów"
                views={123456}
                timestamp="2 days ago"
                channelImage={channel}
                videoImage={thumbnail}
                timesold="2 days ago"
            />
            <Card
                title="How to Build a YouTube Clone with React and Tailwind CSS"
                channel="Code with Ania Kubów"
                views={123456}
                timestamp="2 days ago"
                channelImage={channel}
                videoImage={thumbnail}
                timesold="2 days ago"
            />

        </div>
    );
};

export default MainView;
