import { Image } from "react-native";
import EmptyImage from "./EmptyImage";

type ThumbnailProps = {
	imageUrl: string | null;
};
function ItemThumbnail({ imageUrl }: ThumbnailProps) {
	return imageUrl ? (
		<Image src={imageUrl} width={56} height={56} className="rounded-lg" />
	) : (
		<EmptyImage />
	);
}

export default ItemThumbnail;
