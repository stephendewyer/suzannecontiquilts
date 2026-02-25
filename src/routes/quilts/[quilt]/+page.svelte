<script lang="ts">
    import quilts from '$lib/data/quilts.json';
    import { Splide, SplideSlide, type Options } from '@splidejs/svelte-splide';
    import '@splidejs/svelte-splide/css/skyblue';
    import stitches from '$lib/images/icons/stitches.svg';
    import NextButton from '$lib/components/buttons/NextButton.svelte';
    import PrevButton from '$lib/components/buttons/PreviousButton.svelte';
    import { PUBLIC_DOMAIN } from '$env/static/public';
	import { afterUpdate } from 'svelte';

    export let data;

    let currentQuilt: Quilt;

    $: currentQuilt = data.currentQuilt[0];

    let nextQuiltID: number = 0;

    $: nextQuiltID;

    let nextQuiltSlug: string = "";

    $: nextQuiltSlug;

    let quiltsCount: number = quilts.length;
    
    $: quiltsCount;

    let quiltImages: string[] = [];

    $: quiltImages = data.quiltImages;

    let currentQuiltPoster: string = "";
   
    $: currentQuiltPoster = quiltImages[0].substring(1);

    // get the previous quilt data

    let prevQuiltID: number = 0;
    let prevQuiltSlug: string = "";

    $: if (currentQuilt.id >= 2) {
        prevQuiltID = currentQuilt.id - 1;
    } else {
        prevQuiltID = quiltsCount;
    };

    $: quilts.forEach((quilt) => {
        if (prevQuiltID === quilt.id) {
            prevQuiltSlug = quilt.slug;
        };
    });

    // get the next quilt data

    $: if (currentQuilt.id <= (quiltsCount - 1)) {
        nextQuiltID = currentQuilt.id + 1;
    } else {
        nextQuiltID = 1;
    };
    
    // begin Splide
    
    let main: any = Splide;
    let thumbs: any = SplideSlide;

    const mainOptions: Options = {
        type      : 'loop',
        perPage   : 1,
        perMove   : 1,
        gap       : '1rem',
        pagination: false,
        fixedWidth: '100%',
        rewind: true,
        autoplay: true,
        arrows: false,
    };

    const thumbsOptions: Options = {
        type        : 'slide',
        rewind      : true,
        gap         : '1rem',
        pagination  : false,
        fixedWidth  : 120,
        fixedHeight : 70,
        cover       : true,
        isNavigation: true,
        updateOnMove: true,
        focus      : 'center',
    };

    $: if ( main && thumbs ) {
        afterUpdate(() => {
            main.sync( thumbs.splide );
        });
    }; 

  // end Splide

</script>

<svelte:head>
	<title>{currentQuilt.name} - Suzanne Conti Quilts</title>
	<meta name="description" content={`Explore the ‘${currentQuilt.name}’ quilt by Suzanne Conti—an exquisite textile piece crafted with precision and creativity.`} />
    <meta property="og:image" content={`${PUBLIC_DOMAIN}${currentQuiltPoster}`} />
    <link rel="canonical" href={`https://suzannecontiquilts.vercel.app/quilts/${currentQuilt.slug}` }/>
    <meta property="og:type" content="article" />
    <meta property="og:title" content="Alaska North Pole Quilt | Suzanne Conti Quilts" />
    <meta property="og:description" content={`Explore the ‘${currentQuilt.name}’ quilt by Suzanne Conti—an exquisite textile piece crafted with precision and creativity.`}/>
    <meta property="og:url" content={`https://suzannecontiquilts.vercel.app/quilts/${currentQuilt.slug}` } />
</svelte:head>

<div class="quilt">
    {#key quiltImages}
        <div class="main_splide_container">
            <Splide 
                aria-label="quilt images" 
                options={ mainOptions } 
                bind:this={ main }
            >
                {#each quiltImages as quiltImage, ix}
                    <SplideSlide>
                        <img 
                            class="slide_image"
                            src={quiltImage} 
                            alt="{currentQuilt.name} image {ix}" 
                        />
                    </SplideSlide>
                {/each}
            </Splide> 
        </div>
        <div class="thumbnails_splide_container">
            <div class="thumbnails">
                <Splide 
                    aria-label="quilt thumbnails" 
                    options={ thumbsOptions }
                    bind:this={ thumbs }
                >
                    {#each quiltImages as quiltImage, ix}
                        <SplideSlide>
                            <img 
                                src={quiltImage} 
                                alt="{currentQuilt.name} image {ix}"
                            />
                        </SplideSlide>
                    {/each}
                </Splide> 
            </div>
        </div> 
    {/key}
    <div class="quilt_details">
        <h2 class="quilt_title">
            {currentQuilt.name}
            <div class="underline_stitches">
                <img src={stitches} alt="stitches"/>
            </div>
        </h2>
        <div class="quilt_info">
            <ul>  
                <li class="quilt_info_list_item list_item_background">
                    <h3 class="quilt_info_heading">
                        Date started: 
                    </h3>
                    {#if (currentQuilt.date_start !== (false || null))}
                        <p class="quilt_info_paragraphs">
                            {currentQuilt.date_start}
                        </p>
                    {/if}
                </li>
                <li class="quilt_info_list_item">
                    <h3 class="quilt_info_heading">
                        Date finished:
                    </h3>
                    {#if (currentQuilt.date_finished !== (false || null))}
                        <p class="quilt_info_paragraphs">
                            {currentQuilt.date_finished}
                        </p>
                    {/if}
                </li>
                <li class="quilt_info_list_item list_item_background">
                    <h3 class="quilt_info_heading">
                        Size:
                    </h3>
                    {#if (currentQuilt.size !== (false || null))}
                        <p class="quilt_info_paragraphs">
                            {currentQuilt.size}
                        </p>
                    {/if}
                </li>
                <li class="quilt_info_list_item">
                    <h3 class="quilt_info_heading">
                        Techniques:
                    </h3>
                    <p class="quilt_info_paragraphs">
                        {currentQuilt.techniques?.join(", ")}
                    </p>
                </li>
                <li class="quilt_info_list_item list_item_background">
                    <h3 class="quilt_info_heading">
                        Blocks:
                    </h3>
                    {#if (currentQuilt.blocks)}
                        <p class="quilt_info_paragraphs">
                            {currentQuilt.blocks}
                        </p>
                    {/if}
                </li>
                <li class="quilt_info_list_item">
                    <h3 class="quilt_info_heading">
                        Orphan blocks:
                    </h3>
                    {#if (currentQuilt.orphan_blocks)}
                        <p class="quilt_info_paragraphs">
                            {currentQuilt.orphan_blocks}
                        </p>
                    {/if}
                </li>
                <li class="quilt_info_list_item list_item_background">
                    <h3 class="quilt_info_heading">
                        Patterns:
                    </h3>
                    {#if (currentQuilt.patterns)}
                        <p class="quilt_info_paragraphs">
                            {currentQuilt.patterns.join(", ")}
                        </p>
                    {/if}
                </li>
                <li class="quilt_info_list_item">
                    <h3 class="quilt_info_heading">
                        Details:
                    </h3>
                    {#if (currentQuilt.details)}
                        <p class="quilt_info_paragraphs">
                            {currentQuilt.details}
                        </p>
                    {/if}
                </li>
                <li class="quilt_info_list_item list_item_background">
                    <h3 class="quilt_info_heading">
                        Collection:
                    </h3>
                    {#if (currentQuilt.collection)}
                        <p class="quilt_info_paragraphs">
                            {currentQuilt.collection}
                        </p>
                    {/if}
                </li>
            </ul>
        </div> 
    </div>
    <div class="buttons_container">
        {#each quilts as quiltPrev, i}
            {#if prevQuiltID === quiltPrev.id}
                <a 
                    href={`/quilts/${quiltPrev.slug}/`} 
                    aria-label="link to ${quiltPrev.name}"
                >
                    <PrevButton>
                        {quiltPrev.name}
                    </PrevButton>
                </a>
            {/if}
        {/each}
        {#each quilts as quiltNext, i}
            {#if nextQuiltID === quiltNext.id}
                <a
                    href={`/quilts/${quiltNext.slug}/`}
                    aria-label="link to ${quiltNext.name}"
                >
                    <NextButton>
                        {quiltNext.name}
                    </NextButton>
                </a>
            {/if}
        {/each}
    </div>
</div>
<style>
    .main_splide_container {
        max-width: 2000px;
        width: 100%;
        height: auto;
        max-height: 1333px;
        overflow: hidden;
        margin: 0 auto 2rem auto;
    }

    .slide_image {
        width: 100%;
        height: 100%;
        max-height: 1333px;
        object-fit: cover;
    }

    .thumbnails_splide_container {
        width: 100%;
        max-width: 2000px;
        margin: 0 auto;
    }

    .thumbnails {
        padding: 0 10rem;
    }

    .quilt_details {
        max-width: 40rem;
        width: 100%;
        padding: 0 1rem;
        margin: 1rem auto;
    }

    .quilt_title {
        width: 100%;
        margin: 4rem auto 1rem auto;
        padding: 0 1rem 0 1rem;
        text-align: center;
        font-size: 2.5rem;
        display: flex;
        flex-direction: column;
        align-items: center;
    }

    .underline_stitches {
        width: 12rem;
        margin: 1rem auto auto auto;
        display: flex;
        flex-direction: column;
        justify-content: flex-start;
    }

    .quilt_info {
        text-align: left;
        margin: 2rem auto auto auto;
    }

    ul {
		list-style: none;
		margin: 0;
		padding: 0;
	}

    .quilt_info_list_item {
        display: flex;
        flex-direction: row;
        padding: 0.5rem 1rem;
    }

    .list_item_background {
        background-color: rgba(233, 237, 255, 0.5);
    }

    .quilt_info_heading {
        margin: 0;
        padding: 0 0.5rem 0 0;
        width: 40%;
        height: 100%;
        font-size: 1.75rem;
        text-align: left;
    }

    .quilt_info_paragraphs {
        margin: 0;
        width: 60%;
        font-weight: bold;
    }

    .buttons_container {
        width: 100%;
        max-width: 2000px;
        margin: 2rem auto;
        padding: 0 2rem;
        display: flex;
        flex-direction: row;
        justify-content: space-between;
    }

    @media (max-width: 750px) {

        .main_splide_container {
            margin: 0 0 1rem 0;
        }

        .slide_image {
            width: 100%;
            height: 20rem;
            object-fit: cover;
        }

        .thumbnails {
            padding: 0 1rem;
        }
        
        .quilt_title {
            width: 100%;
            margin: 1.75rem auto 1rem auto;
            padding: 0 1rem 1rem;
            text-align: center;
            font-size: 1.5rem;
            display: flex;
            flex-direction: column;
            align-items: center;
        }

        .underline_stitches {
            width: 8rem;
            margin: 0.5rem auto auto auto;
        }

        .quilt_info {
            margin: 0rem auto auto auto;
        }

        .quilt_info_list_item {
            display: flex;
            flex-direction: column;
        }

        .quilt_info_heading {
            margin: 0;
            padding: 0 0.5rem 0 0;
            width: 100%;
            height: 100%;
            font-size: 1rem;
            text-align: left;
        }

        .quilt_info_paragraphs {
            margin: 0;
            width: 100%;
        }

        .buttons_container {
            width: auto;
            max-width: auto;
            margin: 0;
            padding: 0;
        }
    }

</style>