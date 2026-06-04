interface ImagePlaceholderProps {
  caption: string;
}

export default function ImagePlaceholder({ caption }: ImagePlaceholderProps) {
  return (
    <div className="my-8">
      <div className="w-full h-48 md:h-64 bg-gradient-to-br from-gray-200 to-gray-300 rounded-lg flex items-center justify-center">
        <span className="text-gray-500 text-lg font-sans">📷 Image placeholder</span>
      </div>
      {caption && (
        <p className="mt-2 text-xs text-gray-500 font-sans text-right">{caption}</p>
      )}
    </div>
  );
}
