let imgs = $(".our-work .box");

$(".our-work li").click(function (e){
    $(".our-work li").removeClass("active");
    $(this).addClass("active");

    let filterText = $(e.currentTarget).text().trim();
    
    if (filterText === 'All'){
        // Use the jQuery .parent() method
        imgs.parent().addClass("d-block").removeClass("d-none");
    }
    else{
        imgs.each(function() {
            let $this = $(this); // Cache the jQuery object for efficiency
            
            // Use the jQuery .parent() method
            if($this.data("work") !== filterText){
                $this.parent().removeClass("d-block").addClass("d-none");
            }
            else{
                $this.parent().addClass("d-block").removeClass("d-none");
            }
        });
    }
});
