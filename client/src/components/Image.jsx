import { IKImage } from "imagekitio-react";
import {IK_URL_ENDPOINT  } from "../config";


const Image = ({ src, className, w, h, alt }) => {
  return (
    <IKImage
      urlEndpoint={IK_URL_ENDPOINT}
      path={src}
      className={className}
      loading="lazy"
      lqip={{ active: true, quality: 20 }}
      alt={alt}
      width={w}
      height={h}
      transformation={[
        {
          width: w,
          height: h,
        },
      ]}
    />
  );
};

export default Image;
