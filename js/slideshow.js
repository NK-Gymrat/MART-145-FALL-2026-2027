$(document).ready(function () {
	
	var current = 0;
	
	$(".slide").hide();
	$(".slide").eq(current).show();
	
	$(".next").click(function(){
		$(".slide").eq(current).fadeOut(400);
		current = current + 1;
		if (current >3) {
			current = 0;
		}
		$(".slide").eq(current).fadeIn(400);
	});
	
	$(".prev").click(function () {
		$(".slide").eq(current).fadeOut(400);
		current = current - 1;
		if (current < 0) {
			current = 3;
		}
		$(".slide").eq(current).fadeIn(400);
	});
});