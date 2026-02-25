import quilts from '$lib/data/quilts.json';

export const load = async ({params}) => {

    // const slug = params.slug;

    // return quilt

    const currentQuilt = quilts.filter(quilt => {
        if (params.quilt === quilt.slug) {
            return quilt;
        };
    });

    // get the quilt images URLS

    const imageModules = import.meta.glob("$lib/images/quilts/**/*.{avif,gif,heif,jpeg,jpg,png,tiff,webp}", {
        eager: true
    });

    const imageUrls = Object.values(imageModules).map((module) => {
            // @ts-ignore
            return module.default;
    });

    const currentQuiltImagesFileNamesNoFileExtensions = currentQuilt[0].images.map((image) => {
        return (image.split(".")[0]).split("/")[2];
    });

    /**
     * @type {string[]}
     */
    let quiltImages = [];
    
    currentQuiltImagesFileNamesNoFileExtensions.forEach((quiltImage) => {
        imageUrls.filter((imageUrl) => {
            const splitImageUrl = imageUrl.split("/");
            const fileNameNoFileExtension = splitImageUrl[splitImageUrl.length - 1].split(".")[0];
            if (fileNameNoFileExtension === quiltImage) {
                quiltImages = [...quiltImages, imageUrl];
            } else {
                return;
            };
        });
    });

    return {
        currentQuilt,
        quiltImages
    };

};