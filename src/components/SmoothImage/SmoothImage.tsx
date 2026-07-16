import { useState, type ImgHTMLAttributes, type SyntheticEvent } from 'react';
import './SmoothImage.css';

interface Props extends Omit<ImgHTMLAttributes<HTMLImageElement>, 'alt' | 'src'> {
    src: string;
    alt: string;
    wrapperClassName?: string;
    aspectRatio?: string;
}

const SmoothImage = ({
    src,
    alt,
    wrapperClassName = '',
    className = '',
    aspectRatio,
    loading = 'lazy',
    decoding = 'async',
    onError,
    ...imageProps
}: Props) => {
    const [loadedSrc, setLoadedSrc] = useState<string | null>(null);
    const [failedSrc, setFailedSrc] = useState<string | null>(null);
    const isLoaded = loadedSrc === src;
    const hasFailed = failedSrc === src;

    const handleLoad = async ({ currentTarget }: SyntheticEvent<HTMLImageElement>) => {
        try {
            await currentTarget.decode();
        } catch {
            // La imagen puede estar lista aunque decode() no sea compatible o sea interrumpido.
        }

        setLoadedSrc(src);
    };

    const handleError = (event: SyntheticEvent<HTMLImageElement>) => {
        setFailedSrc(src);
        onError?.(event);
    };

    const stateClassName = isLoaded
        ? 'smooth-image--loaded'
        : hasFailed
            ? 'smooth-image--error'
            : 'smooth-image--loading';

    return (
        <span
            className={`smooth-image ${stateClassName} ${wrapperClassName}`.trim()}
            style={{ aspectRatio }}
        >
            <img
                {...imageProps}
                src={src}
                alt={alt}
                className={`smooth-image__image ${className}`.trim()}
                loading={loading}
                decoding={decoding}
                onLoad={(event) => void handleLoad(event)}
                onError={handleError}
            />
        </span>
    );
};

export default SmoothImage;
