$('#lucky').click(function () {
    if ($('#query').val() == '') {
        alert("Please enter a query");
        return;
    }
    const searchVal = encodeURIComponent($('#query').val());
    $.ajax('https://google.serper.dev/search?q=' + searchVal + '&apiKey=0ae4269e984814aec755a474b807bb1bad6ad68b')
    .done(function (data) {
        const luckyURL = data.organic[0].link;
        window.open(luckyURL, '_blank').focus();
    })
    .fail(function () {
        alert('Could not get data');
    });
});