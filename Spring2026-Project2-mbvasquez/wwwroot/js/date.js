$('#currentTime').click(function () {
    const currentTime = new Date().toLocaleTimeString('en-US', {
        hour: 'numeric',
        minute: 'numeric',
        hour12: true
    });
    let dialogue = `<p>The current time is ${currentTime}</p>`;
    $('#time').html(dialogue);
    $('#time').dialog("open");
});