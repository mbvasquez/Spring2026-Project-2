$('#search').click(function () {
    doSearch();
});

$('#query').keyup(function (e) {
    const ENTER_KEY_CODE = 13;
    if (e.keyCode === ENTER_KEY_CODE) {
        doSearch();
    }
});

function doSearch() {
    if ($('#query').val() == '') {
        alert("Please enter a query");
        return;
    }
    const searchVal = encodeURIComponent($('#query').val());
    $.ajax('https://google.serper.dev/search?q=' + searchVal + '&apiKey=0ae4269e984814aec755a474b807bb1bad6ad68b')
    .done(function (data) {
        let results = '';
        // Knowledge Graph
        if ("knowledgeGraph" in data) {
            results += `<div id="knowledgeGraph"><h3>${data.knowledgeGraph.title}</h3><p>${data.knowledgeGraph.type}</p>`;
            if ("imageUrl" in data.knowledgeGraph) {
                results += `<p><img src="${data.knowledgeGraph.imageUrl}" width="200" alt="${data.knowledgeGraph.title}"></p>`;
            }
            if ("website" in data.knowledgeGraph) {
                results += `<p><a href="${data.knowledgeGraph.website}" target="_blank">${data.knowledgeGraph.title}</a></p>`
            }
            if ("description" in data.knowledgeGraph) {
                results += `<p>${data.knowledgeGraph.description}`;
                if ("descriptionSource" in data.knowledgeGraph) {
                    results += ` Source: <a href="${data.knowledgeGraph.descriptionLink}" target="_blank">${data.knowledgeGraph.descriptionSource}</a>`;
                }
                results += '</p>';
            }
            if ("attributes" in data.knowledgeGraph) {
                results += '<ul>'
                for (const [key,value] of Object.entries(data.knowledgeGraph.attributes)) {
                    results += `<li>${key}: ${value}</li>`;
                }
                results += '</ul>'
            }
            results += '</div>';
        }
        // Search Results
        results += '<div id="results"><h3>Search Results</h3>';
        for (let i = 0; i < data.organic.length; i++) {
            results += `<p><b>${data.organic[i].title}</b> | <a href="${data.organic[i].link}" target="_blank">
                ${data.organic[i].link}</a><br>${data.organic[i].snippet}</p><br>`;
        }
        // People also ask for
        results += '</div>';
        if ("peopleAlsoAsk" in data) {
            results += '<div id="peopleAlsoAsk"><h3>People also search for</h3>';
            for (let i = 0; i < data.peopleAlsoAsk.length; i++) {
                results += `<p><b>${data.peopleAlsoAsk[i].question}</b>`;
                if ("link" in data.peopleAlsoAsk[i]) {
                    results += ` | <a href="${data.peopleAlsoAsk[i].link}" target="_blank">${data.peopleAlsoAsk[i].title}</a>`;
                }
                results += `<br>${data.peopleAlsoAsk[i].snippet}</p>`;
            }
            results += '</div>';
        }
        // Related Searches
        if ("relatedSearches" in data) {
            results += '<div id="relatedSearches"><h3>Related Searches</h3><ul>';
            for (let i = 0; i < data.relatedSearches.length; i++) {
                results += `<li>${data.relatedSearches[i].query}</li>`;
            }
            results += '</ul></div>';
        }
        $('#searchResults').html(results);
        $('#searchResults').show();
    })
    .fail(function () {
        alert('Could not get data');
    });
}