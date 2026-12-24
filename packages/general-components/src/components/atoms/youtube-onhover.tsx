import type { YoutubeOnHoverProps } from '@general/types';

function YoutubeOnHover({ id }: YoutubeOnHoverProps) {
  return (
    <div
      data-component="youtube-onhover"
      className="w-full h-full absolute z-1 pointer-events-none"
    >
      <iframe
        className="w-full h-full"
        src={`https://www.youtube.com/embed/${id}?controls=0&mute=1&showinfo=0&rel=0&autoplay=1&loop=1&enablejsapi=1`}
        title="YouTube video player"
        frameBorder="0"
        allow="autoplay"
        referrerPolicy="strict-origin-when-cross-origin"
      ></iframe>
    </div>
  );
}

export { YoutubeOnHover };
