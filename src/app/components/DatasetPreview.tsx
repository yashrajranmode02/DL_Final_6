import { ImageWithFallback } from './figma/ImageWithFallback';
import img1 from '../../imports/1.jpg';
import img2 from '../../imports/4.jpg';
import img3 from '../../imports/1-2.jpg';
import img4 from '../../imports/1-3.jpg';
import img5 from '../../imports/015.jpg';
import img6 from '../../imports/001.jpg';
import img7 from '../../imports/001-1.jpg';
import img8 from '../../imports/007.jpg';
import img9 from '../../imports/001-2.jpg';
import img10 from '../../imports/015-1.jpg';

const images = [
  { src: img1, label: 'Monarch' },
  { src: img2, label: 'Swallowtail' },
  { src: img3, label: 'Morpho' },
  { src: img4, label: 'Painted Lady' },
  { src: img5, label: 'Red Admiral' },
  { src: img6, label: 'Blue Morpho' },
  { src: img7, label: 'Cabbage White' },
  { src: img8, label: 'Viceroy' },
  { src: img9, label: 'Common Buckeye' },
  { src: img10, label: 'Gulf Fritillary' },
];

export function DatasetPreview() {
  return (
    <div className="bg-gray-900 rounded-xl p-8 shadow-md border border-gray-700">
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 xl:grid-cols-10 gap-4">
        {images.map((image, index) => (
          <div key={index} className="group relative overflow-hidden rounded-lg border border-gray-700 hover:shadow-lg transition-all">
            <div className="aspect-square">
              <img
                src={image.src}
                alt={image.label}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-3">
              <p className="text-white text-sm font-medium">{image.label}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
