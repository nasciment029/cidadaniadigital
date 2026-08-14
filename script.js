document.addEventListener("DOMContentLoaded", function () {

    /*
    =====================================================
    ELEMENTOS
    =====================================================
    */

    const menuButton =
        document.getElementById("menuButton");

    const navigation =
        document.getElementById("navigation");

    const navLinks =
        document.querySelectorAll(".nav-link");

    const sections =
        document.querySelectorAll("main section[id]");

    const modal =
        document.getElementById("denuncia");

    const modalClose =
        document.getElementById("modalClose");

    const modalOk =
        document.getElementById("modalOk");


    /*
    =====================================================
    MENU MOBILE
    =====================================================
    */

    if (menuButton && navigation) {

        menuButton.addEventListener(
            "click",
            function () {

                const opened =
                    navigation.classList.toggle("open");

                menuButton.classList.toggle(
                    "active",
                    opened
                );

                menuButton.setAttribute(
                    "aria-expanded",
                    opened
                );

                menuButton.setAttribute(
                    "aria-label",
                    opened
                        ? "Fechar menu"
                        : "Abrir menu"
                );
            }
        );
    }


    /*
    =====================================================
    FECHAR MENU AO CLICAR
    =====================================================
    */

    navLinks.forEach(function (link) {

        link.addEventListener(
            "click",
            function () {

                if (!navigation || !menuButton) {
                    return;
                }

                navigation.classList.remove("open");

                menuButton.classList.remove("active");

                menuButton.setAttribute(
                    "aria-expanded",
                    "false"
                );

                menuButton.setAttribute(
                    "aria-label",
                    "Abrir menu"
                );
            }
        );
    });


    /*
    =====================================================
    SCROLL SUAVE
    =====================================================
    */

    document
        .querySelectorAll('a[href^="#"]')
        .forEach(function (link) {

            link.addEventListener(
                "click",
                function (event) {

                    const targetId =
                        link.getAttribute("href");

                    if (
                        !targetId ||
                        targetId === "#"
                    ) {
                        return;
                    }

                    const target =
                        document.querySelector(
                            targetId
                        );

                    if (!target) {
                        return;
                    }

                    event.preventDefault();

                    target.scrollIntoView({
                        behavior: "smooth",
                        block: "start"
                    });
                }
            );
        });


    /*
    =====================================================
    MENU ATIVO DURANTE O SCROLL
    =====================================================
    */

    const observer =
        new IntersectionObserver(
            function (entries) {

                entries.forEach(
                    function (entry) {

                        if (!entry.isIntersecting) {
                            return;
                        }

                        const id =
                            entry.target.id;

                        navLinks.forEach(
                            function (link) {

                                const href =
                                    link.getAttribute(
                                        "href"
                                    );

                                link.classList.toggle(
                                    "active",
                                    href === `#${id}`
                                );
                            }
                        );
                    }
                );

            },
            {
                rootMargin:
                    "-25% 0px -65% 0px",

                threshold: 0
            }
        );


    sections.forEach(function (section) {

        observer.observe(section);

    });


    /*
    =====================================================
    MODAL DE DENÚNCIA
    =====================================================
    */

    function openModal(event) {

        if (event) {
            event.preventDefault();
        }

        if (!modal) {
            return;
        }

        modal.classList.add("show");

        modal.setAttribute(
            "aria-hidden",
            "false"
        );

        document.body.style.overflow =
            "hidden";
    }


    function closeModal() {

        if (!modal) {
            return;
        }

        modal.classList.remove("show");

        modal.setAttribute(
            "aria-hidden",
            "true"
        );

        document.body.style.overflow =
            "";
    }


    /*
    =====================================================
    BOTÕES DENUNCIE
    =====================================================
    */

    const reportButtons =
        document.querySelectorAll(
            ".denuncia-top, .denuncia-footer"
        );


    reportButtons.forEach(
        function (button) {

            button.addEventListener(
                "click",
                openModal
            );

        }
    );


    /*
    =====================================================
    FECHAR MODAL
    =====================================================
    */

    if (modalClose) {

        modalClose.addEventListener(
            "click",
            closeModal
        );

    }


    if (modalOk) {

        modalOk.addEventListener(
            "click",
            closeModal
        );

    }


    /*
    =====================================================
    FECHAR CLICANDO FORA
    =====================================================
    */

    if (modal) {

        modal.addEventListener(
            "click",
            function (event) {

                if (
                    event.target === modal
                ) {
                    closeModal();
                }

            }
        );

    }


    /*
    =====================================================
    ESC FECHA MODAL
    =====================================================
    */

    document.addEventListener(
        "keydown",
        function (event) {

            if (
                event.key === "Escape"
            ) {
                closeModal();
            }

        }
    );


    /*
    =====================================================
    ANIMAÇÃO DOS CARDS
    =====================================================
    */

    const animatedElements =
        document.querySelectorAll(
            ".identify-item, .impact-container, .qr-container"
        );


    animatedElements.forEach(
        function (element) {

            element.style.opacity = "0";

            element.style.transform =
                "translateY(20px)";

            element.style.transition =
                "opacity 0.6s ease, transform 0.6s ease";
        }
    );


    const animationObserver =
        new IntersectionObserver(
            function (entries, observer) {

                entries.forEach(
                    function (entry) {

                        if (
                            !entry.isIntersecting
                        ) {
                            return;
                        }

                        entry.target.style.opacity =
                            "1";

                        entry.target.style.transform =
                            "translateY(0)";

                        observer.unobserve(
                            entry.target
                        );
                    }
                );

            },
            {
                threshold: 0.1
            }
        );


    animatedElements.forEach(
        function (element) {

            animationObserver.observe(
                element
            );
        }
    );


    /*
    =====================================================
    FECHAR MENU AO REDIMENSIONAR
    =====================================================
    */

    window.addEventListener(
        "resize",
        function () {

            if (
                window.innerWidth > 700
            ) {

                navigation.classList.remove(
                    "open"
                );

                menuButton.classList.remove(
                    "active"
                );

                menuButton.setAttribute(
                    "aria-expanded",
                    "false"
                );
            }

        }
    );

});