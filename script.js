$(document).ready(function () {
    console.log("jQuery is ready!");

    // === Part 1 ===
    $("#changeContent").click(function () {
        $("#elementById").text("by ID");
        $(".elementByClass").html("by class");
        $("p.elementByTag").text("by tag");
    });

    $("#changeStyle").click(function () {
        $("#elementById").css("color", "red");
        $(".elementByClass").css({
            "background-color": "yellow",
            "padding": "10px",
            "border": "2px solid black",
        });
        $("p.elementByTag").css({
            "font-size": "20px",
            "color": "blue",
        });
    });

    // === Part 2 (no buttons; toggles only) ===
    $("#toggleVisibility").change(function () {
        $(this).is(":checked") ? $("#visibilityParagraph").show() : $("#visibilityParagraph").hide();
    });

    $("#toggleFade").change(function () {
        $(this).is(":checked") ? $("#fadeImage").fadeIn() : $("#fadeImage").fadeOut();
    });

    $(".panel-header").click(function () {
        $(".panel-content").slideToggle();
        const isVisible = $(".panel-content").is(":visible");
        $("#toggleSlide").prop("checked", isVisible);
    });

    $("#toggleSlide").change(function () {
        $(this).is(":checked") ? $(".panel-content").slideDown() : $(".panel-content").slideUp();
    });

    // Ensure initial state based on checkboxes
    if (!$("#toggleVisibility").is(":checked")) $("#visibilityParagraph").hide();
    if (!$("#toggleFade").is(":checked")) $("#fadeImage").hide();
    if ($("#toggleSlide").is(":checked")) $(".panel-content").show(); else $(".panel-content").hide();

    // === Part 3 ===
    let itemCounter = 0;
    $("#addItem").click(function () {
        itemCounter += 1;
        $("#itemList").append($("<li>").addClass("list-group-item").text("item " + itemCounter));
    });
    $("#removeItem").click(function () {
        $("#itemList li:last").remove();
    });

    // Toggle image src between two images
    let imageToggle = true;
    $("#changeImageBtn").click(function () {
        if (imageToggle) {
            $("#changeableImage").attr("src", "assets/img.png");
            $(this).text("Change to Image 1");
        } else {
            $("#changeableImage").attr("src", "assets/img_1.png");
            $(this).text("Change to Image 2");
        }
        imageToggle = !imageToggle;
    });

    // Toggle link href/text
    let linkToggle = true;
    $("#changeLinkBtn").click(function () {
        if (linkToggle) {
            $("#changeableLink").attr("href", "https://www.google.com").text("Visit Google.com");
            $(this).text("Change Link to Example");
        } else {
            $("#changeableLink").attr("href", "https://du.astanait.edu.kz/login").text("Visit DU");
            $(this).text("Change Link to Google");
        }
        linkToggle = !linkToggle;
    });

    // Live form outputs
    $("#nameInput").on("input", function () {
        $("#nameOutput").text($(this).val());
    });
    $("#emailInput").on("input", function () {
        $("#emailOutput").text($(this).val());
    });

    // === Part 4 (boxes) ===
    $("#animateBox1").click(function () {
        $("#box1").stop(true, true).css({ width: "100px", height: "100px", left: "0px" })
            .animate({ width: "200px", height: "200px", left: "100px" }, 1000);
    });

    $("#animateBox2").click(function () {
        $("#box2").stop(true, true).css({ left: "0px", top: "0px", width: "100px", height: "100px" })
            .animate({ left: "200px" }, 500)
            .animate({ top: "100px" }, 500)
            .animate({ width: "50px", height: "50px" }, 500)
            .animate({ left: "0px", top: "0px", width: "100px", height: "100px" }, 500);
    });

    $("#animateBox3").click(function () {
        $("#box3").stop(true, true).css({ width: "100px", height: "100px", left: "0px", opacity: "1" })
            .animate({ width: "150px", height: "150px", left: "150px", opacity: "0.5" }, 1000);
    });

    // === Part 5: Gallery + modal ===
    $(".gallery-img").click(function () {
        $("#modalImage").attr("src", $(this).attr("src"));
        $("#imageModal").fadeIn();
    });
    $(".close-modal").click(function () {
        $("#imageModal").fadeOut();
    });
    $("#imageModal").click(function (e) {
        if (e.target === this) $(this).fadeOut();
    });

    // === Project 3: Bouncing Ball (VERTICAL) ===
    let ballAnimating = false;

    $("#startBall").click(function () {
        if (ballAnimating) return;
        ballAnimating = true;

        function bounceBallVertically() {
            const containerHeight = $(".ball-container").height();
            const ballHeight = $("#bouncingBall").outerHeight();
            const maxTop = containerHeight - ballHeight; // bottom limit

            $("#bouncingBall").animate({ top: maxTop + "px" }, 2000, "linear", function () {
                if (ballAnimating) {
                    $("#bouncingBall").animate({ top: "0px" }, 2000, "linear", function () {
                        if (ballAnimating) bounceBallVertically();
                    });
                }
            });
        }

        // Start clean from top
        $("#bouncingBall").stop(true, true).css({ top: "0px" });
        bounceBallVertically();
    });

    $("#stopBall").click(function () {
        ballAnimating = false;
        $("#bouncingBall").stop(true, false);
    });
});