import { writable } from "svelte/store";

export const createSearchStore = (
    /** @type {SearchQuilt[]} */ data
) => {

    let /** @type {SearchTermsObj} */ searchObj = {
        name: "",
        patterns: [],
        techniques: []
    };

    const { subscribe, set, update } = writable({
        data: data,
        filtered: data,
        search: { ...searchObj },
    });
    return {
        subscribe,
        set,
        update,
    };
}

export const searchHandler = (/** @type {{ data: SearchQuilt[]; filtered: SearchQuilt[]; search: SearchTermsObj; }} */ store) => {

    const searchQuiltName = store.search.name.toLowerCase() || "";

    /**
     * @type {string[]}
     */
    let searchQuiltPatterns = [];

    store.search.patterns.forEach((pattern) => {
        searchQuiltPatterns = [...searchQuiltPatterns, pattern.label]
    });

    /**
     * @type {string[]}
     */
    let searchQuiltTechniques = [];

    store.search.techniques.forEach((technique) => {
        searchQuiltTechniques = [...searchQuiltTechniques, technique.label]
    });

    store.filtered = store.data.filter((/** @type {{ searchTerms: SearchTerms; }} */ item) => {
        // apply quilt name filter first
        // if search quilt by name value is empty, continue to apply patterns and techniques filters
        // else if search quilt searchTerm.name value includes seach by name input value, continue to apply patterns and techniques filters, 
        if (searchQuiltName === "") {
            if (searchQuiltPatterns.length === 0) {

                if (searchQuiltTechniques.length === 0) {

                    return item;

                } else if (searchQuiltTechniques.length > 0) {
                    // assuming search quilt name input is empty and searchQuiltPatterns is empty
                    // create an array of patterns shared between searchQuiltTechniques and item techniques
                    /**
                     * @type {string[]}
                     */
                    let matchingTechniques = [];
                    item.searchTerms.techniques.forEach((technique) => {
                        searchQuiltTechniques.forEach((searchedTechnique) => {
                            if (technique.toLowerCase() === searchedTechnique.toLowerCase()) {
                                matchingTechniques = [...matchingTechniques, searchedTechnique];
                            };
                        });
                    });
                    // if matching techniques array is same length as searchQuiltTechniques array, return item
                    if (matchingTechniques.length === searchQuiltTechniques.length) {
                        return item;
                    };
                };

            } else {
                // assuming search quilt name input is empty and searchQuiltPatterns is not empty
                // create an array of patterns shared between searchQuiltPatterns and item patterns
                /**
                 * @type {string[]}
                 */
                let matchingPatterns = [];
                item.searchTerms.patterns.forEach((pattern) => {
                    searchQuiltPatterns.forEach((searchedPattern) => {
                        if (pattern.toLowerCase() === searchedPattern.toLowerCase()) {
                            matchingPatterns = [...matchingPatterns, searchedPattern];
                        };
                    });
                });
                // if matching patterns array is the same length as search patterns length, continue to apply techniques filter
                if (matchingPatterns.length === searchQuiltPatterns.length) {

                    /**
                     * @type {string[]}
                     */
                    let matchingTechniques = [];
                    item.searchTerms.techniques.forEach((technique) => {
                        searchQuiltTechniques.forEach((searchedTechnique) => {
                            if (technique.toLowerCase() === searchedTechnique.toLowerCase()) {
                                matchingTechniques = [...matchingTechniques, searchedTechnique];
                            };
                        });
                    });

                    if (matchingTechniques.length === searchQuiltTechniques.length) {
                        return item;
                    };

                } else {

                    return;

                };
            };
        
        } else if (item.searchTerms.name.toLowerCase().includes(searchQuiltName)) {
            if (searchQuiltPatterns.length === 0) {

                if (searchQuiltTechniques.length === 0) {
                    
                    return item;

                } else if (searchQuiltTechniques.length > 0) {
                    // assuming search quilt name input is not empty and searchQuiltPatterns is empty
                    // create an array of patterns shared between searchQuiltTechniques and item techniques
                    /**
                     * @type {string[]}
                     */
                    let matchingTechniques = [];
                    item.searchTerms.techniques.forEach((technique) => {
                        searchQuiltTechniques.forEach((searchedTechnique) => {
                            if (technique.toLowerCase() === searchedTechnique.toLowerCase()) {
                                matchingTechniques = [...matchingTechniques, searchedTechnique];
                            };
                        });
                    });
                    // if matching techniques array is same length as searchQuiltTechniques array, return item
                    if (matchingTechniques.length === searchQuiltTechniques.length) {
                        return item;
                    };
                };

            } else {
                // assuming search quilt name input is not empty and searchQuiltPatterns is not empty
                // create an array of patterns shared between searchQuiltPatterns and item patterns
                /**
                 * @type {string[]}
                 */
                let matchingPatterns = [];
                item.searchTerms.patterns.forEach((pattern) => {
                    searchQuiltPatterns.forEach((searchedPattern) => {
                        if (pattern.toLowerCase() === searchedPattern.toLowerCase()) {
                            matchingPatterns = [...matchingPatterns, searchedPattern];
                        };
                    });
                });
                // if matching patterns array is the same length as search patterns length, continue to apply techniques filter
                if (matchingPatterns.length === searchQuiltPatterns.length) {

                    /**
                     * @type {string[]}
                     */
                    let matchingTechniques = [];
                    item.searchTerms.techniques.forEach((technique) => {
                        searchQuiltTechniques.forEach((searchedTechnique) => {
                            if (technique.toLowerCase() === searchedTechnique.toLowerCase()) {
                                matchingTechniques = [...matchingTechniques, searchedTechnique];
                            };
                        });
                    });

                    if (matchingTechniques.length === searchQuiltTechniques.length) {
                        return item;
                    };

                } else {

                    return;

                };
            };
        } else {

            return;

        };

    });
}