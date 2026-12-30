import Lightbox from "yet-another-react-lightbox";
import { Counter, Fullscreen, Zoom, Slideshow, Thumbnails } from "yet-another-react-lightbox/plugins";
import "yet-another-react-lightbox/styles.css";
import "yet-another-react-lightbox/plugins/thumbnails.css";

export default function GalleryLightbox(props) {
    return <Lightbox {...props} plugins={[Fullscreen, Zoom, Slideshow, Counter, Thumbnails]} />;
}