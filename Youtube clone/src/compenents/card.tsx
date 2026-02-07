interface CardProps {
    title: string;
    channel: string;
    views: number;
    timestamp: string;
    channelImage: string;
    videoImage: string;
    timesold: string;
}

const Card = (props: CardProps) => {
    return (
        <div className="bg-[#0f0f0f] w-128 p-4 rounded-lg">
            
            {/* Thumbnail */}
            <div className="w-full aspect-video overflow-hidden rounded-xl">
                <img
                    src={props.videoImage}
                    alt={props.title}
                    className="w-full h-full object-cover"
                />
            </div>

            {/* Info section */}
            <div className="flex gap-3 mt-3">
                <img
                    src={props.channelImage}
                    alt={props.channel}
                    className="w-10 h-10 rounded-full"
                />

                <div>
                    <h3 className="text-white font-semibold leading-snug">
                        {props.title}
                    </h3>
                    <p className="text-gray-400 text-sm">
                        {props.channel}
                    </p>
                    <p className="text-gray-400 text-sm">
                        {props.views} views • {props.timestamp}
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Card;
