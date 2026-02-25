<script lang="ts">
	import PrimaryButton from '$lib/components/buttons/PrimaryButton.svelte';
    import { onMount } from 'svelte';
    import LoadingSpinner from '$lib/components/loadingSpinners/LoadingSpinner.svelte';

    export let quiltData: SearchQuilt;
        
    const imageModules: Record<string, unknown> = import.meta.glob("$lib/images/thumbnails_quilts/**/*.{avif,gif,heif,jpeg,jpg,png,tiff,webp}", {
        eager: true
    });

    const imageUrls = Object.values(imageModules).map((module: any) => {
        return module.default;
    });

    const quiltImageFileNameNoFileExtension: string = (quiltData.images[0].split(".")[0]).split("/")[2];

    const imageSrc: string[] = imageUrls.filter((imageUrl: string) => {
        const splitImageUrl: string[] = imageUrl.split("/");
        const fileNameNoFileExtension: string = splitImageUrl[splitImageUrl.length - 1].split(".")[0];
        if (fileNameNoFileExtension === quiltImageFileNameNoFileExtension) {
            return imageUrl;
        } else {
            return;
        };
    });

    let cardHovered: boolean = false;

    // $: console.log("cardHovered: ", cardHovered)

    const cardHoverHandler = () => {

        cardHovered = true;

    };

    const cardExitHandler = () => {

        cardHovered = false;

    };

    let pending: boolean = true;

    onMount(() => {
        pending = false;
    });

</script>

{#if (pending)}
    <LoadingSpinner />
{:else}
    <div
        role="treeitem"
        tabindex={quiltData.id}
        aria-selected={cardHovered}
        on:focus={() => cardHoverHandler()}
        on:blur={() => cardExitHandler()}
        on:mouseenter={() => cardHoverHandler()}
        on:mouseover={() => cardHoverHandler()}
        on:mouseleave={() => cardExitHandler()}
        on:mouseout={() => cardExitHandler()}
        class={(cardHovered) ? "quilt_card_hovered" : "quilt_card"}
    >
        <img 
            class="quilt_thumbnail"
            src={imageSrc[0]} 
            alt="{quiltData.name} thumbnail" 
        />
        <div class="quilt_info_container">
            <PrimaryButton quiltCardIsHoveredProp={cardHovered}>
                {quiltData.name}
            </PrimaryButton>
        </div>
    </div>
{/if}

<style>
    .quilt_card {
		position: relative;
        width: 100%;
        margin: 0;
		height: 38rem;
        will-change: filter;
        transition: filter 0.2s linear;
		filter: none;
        overflow-y: hidden;
        display: flex;
        flex-direction: column;
        justify-content: center;
	}

    .quilt_card_hovered {
		position: relative;
		width: 100%;
        height: 38rem;
        will-change: filter;
        transition: filter 0.2s linear;
		filter: drop-shadow(0 0.5rem 0.5rem rgba(0, 0, 0, 0.25));
        overflow-y: hidden;
        display: flex;
        flex-direction: column;
        justify-content: center;
	}

	.quilt_thumbnail {
		position: relative;
		width: 100%;
		height: 100%;
		object-fit: cover;
		object-position: 50% 50%;
	}

	.quilt_info_container {
		position: absolute;
		bottom: 0;
		left: 0;
		right: 0;
		top: 0;
		padding: 1rem;
		display: flex;
		flex-direction: column;
		justify-content: flex-end;
		align-items: center;

	}

    @media (max-width: 1900px) {
        .quilt_card {
            height: 32rem;
        }

        .quilt_card_hovered {
            height: 32rem;
        }
    }

    @media (max-width: 1900px) {
        .quilt_card {
            height: 28rem;
        }

        .quilt_card_hovered {
            height: 28rem;
        }
    }

    @media (max-width: 1200px) {
        .quilt_card {
            height: 24rem;
        }

        .quilt_card_hovered {
            height: 24rem;
        }

    }

    @media (max-width: 750px) {

        .quilt_card {
            height: 20rem;
        }

        .quilt_card_hovered {
            height: 20rem;
        }
    }

</style>