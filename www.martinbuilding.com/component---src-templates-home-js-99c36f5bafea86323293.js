(window.webpackJsonp = window.webpackJsonp || []).push([
    [7], {
        "/lKU": function(e, t, i) {
            var n = i("q1tI");

            function a(e) {
                return n.createElement("svg", e, [n.createElement("path", {
                    d: "M.002 11.677l.94-.94 11.562 11.56-.94.941z",
                    key: 0
                }), n.createElement("path", {
                    d: "M.005 11.56L11.566 0l.94.94L.947 12.5z",
                    key: 1
                })])
            }
            a.defaultProps = {
                viewBox: "0 0 12.5 23.24"
            }, e.exports = a, a.default = a
        },
        DlmI: function(e, t, i) {
            var n = i("q1tI");

            function a(e) {
                return n.createElement("svg", e, [n.createElement("path", {
                    d: "M.005.94L.945 0l11.562 11.56-.94.94z",
                    key: 0
                }), n.createElement("path", {
                    d: "M.002 22.298l11.562-11.562.94.94L.943 23.239z",
                    key: 1
                })])
            }
            a.defaultProps = {
                viewBox: "0 0 12.5 23.24"
            }, e.exports = a, a.default = a
        },
        ZXdF: function(e, t, i) {
            "use strict";
            var n = i("q1tI"),
                a = i.n(n),
                o = i("Wbzz"),
                r = i("vOnD"),
                l = i("6o+1"),
                m = i("xxkJ"),
                d = function(e) {
                    var t = e.type,
                        i = e.to,
                        r = e.text,
                        d = Object(n.useContext)(l.a),
                        p = (d[0], d[1]);
                    switch (t) {
                        case "link":
                            return a.a.createElement(m.a, null, a.a.createElement(h, {
                                to: "/" + i,
                                onClick: function(e) {
                                    e.preventDefault(), p(!0), setTimeout((function() {
                                        Object(o.b)("/" + i), p(!1)
                                    }), 500)
                                }
                            }, a.a.createElement(c, null, r), a.a.createElement(s, null)));
                        case "a":
                            return a.a.createElement(u, {
                                href: i
                            }, a.a.createElement(c, null, r), a.a.createElement(s, null));
                        case "button":
                            return a.a.createElement(f, null, a.a.createElement(c, null, r), a.a.createElement(s, null));
                        default:
                            return null
                    }
                },
                s = r.d.span.withConfig({
                    displayName: "Fill",
                    componentId: "sc-1v4len6-0"
                })(["position:absolute;bottom:0;left:0;width:100%;height:100%;transform:translateY(101%);transform-origin:bottom;background-color:", ";transition:transform 0.6s cubic-bezier(0.19,1,0.22,1);will-change:transform;z-index:1;"], (function(e) {
                    return e.theme.colours.orange
                })),
                c = r.d.span.withConfig({
                    displayName: "ButtonText",
                    componentId: "sc-1v4len6-1"
                })(["position:relative;font-family:", ";font-weight:500;line-height:1.2;font-size:1.2rem;letter-spacing:0.5rem;text-transform:uppercase;transition:color 0.3s ease;z-index:5;@media (max-width:650px){font-size:2rem;}&:before{display:none;}"], (function(e) {
                    return e.theme.fonts.maison
                })),
                p = Object(r.c)(["position:relative;display:inline-block;text-decoration:none;padding:2rem 2.5rem 1.7rem;color:", ";border:2px solid ", ";text-transform:uppercase;overflow:hidden;cursor:pointer;@media (max-width:1000px){padding:2.2rem 1.7rem 1.7rem;}&:focus{outline:0;}&:hover{", "{transform:translateY(0);}", "{color:#fff;}}"], (function(e) {
                    return e.theme.colours.orange
                }), (function(e) {
                    return e.theme.colours.orange
                }), s, c),
                h = Object(r.d)(o.a).withConfig({
                    displayName: "ButtonMainLink",
                    componentId: "sc-1v4len6-2"
                })(["", ""], p),
                u = r.d.a.withConfig({
                    displayName: "ButtonMainA",
                    componentId: "sc-1v4len6-3"
                })(["", ""], p),
                f = r.d.button.withConfig({
                    displayName: "ButtonMainButton",
                    componentId: "sc-1v4len6-4"
                })(["", ""], p);
            d.defaultProps = {
                type: "link",
                to: "/",
                text: "find out more",
                click: null
            }, t.a = d
        },
        i38J: function(e, t, i) {
            "use strict";
            i.r(t);
            i("91GP");
            var n = i("q1tI"),
                a = i.n(n),
                o = i("Bl7J"),
                r = (i("rGqo"), i("yt8O"), i("Btvt"), i("RW0V"), i("KKXr"), i("wEEd")),
                l = i("vOnD"),
                m = i("9eSz"),
                d = i.n(m),
                s = i("5Nr9"),
                c = i.n(s),
                p = i("p9Hw"),
                h = i("0Tit"),
                u = i.n(h),
                f = i("wjRg"),
                g = i("/chS"),
                w = i("TYdL"),
                x = i.n(w),
                y = i("/lKU"),
                b = i.n(y),
                v = i("DlmI"),
                j = i.n(v);
            i("p6Nx");
            var I = function(e) {
                    var t = e.imageCarousel,
                        i = e.carouselText,
                        o = Object(n.useState)(null),
                        l = o[0],
                        m = o[1],
                        d = Object(n.useState)(null),
                        s = d[0],
                        h = d[1],
                        w = Object(n.useState)(0),
                        y = w[0],
                        v = w[1],
                        I = Object(n.useContext)(g.a)[0],
                        Y = Object(r.h)(t[y], (function(e) {
                            return e.slideText
                        }), {
                            from: {
                                opacity: 0
                            },
                            enter: {
                                opacity: 1
                            },
                            leave: {
                                opacity: 1
                            },
                            config: {
                                duration: 2e3
                            }
                        }),
                        W = {
                            Swiper: p.c,
                            slidesPerView: 1,
                            speed: 1200,
                            loopAdditionalSlides: 3,
                            watchSlidesProgress: !0,
                            roundLengths: !0,
                            loop: !0,
                            on: {
                                progress: function() {
                                    for (var e = 0; e < this.slides.length; e += 1) {
                                        var t = this.slides[e].progress * (.9 * this.width);
                                        this.slides[e].querySelector(".front-swiper-image").style.transform = "translate3d(" + t + "px,0, 0)"
                                    }
                                },
                                touchStart: function() {
                                    for (var e = 0; e < this.slides.length; e += 1) this.slides[e].style.transition = ""
                                },
                                setTransition: function(e) {
                                    for (var t = 0; t < this.slides.length; t += 1) this.slides[t].style.transition = e + "ms", this.slides[t].querySelector(".front-swiper-image").style.transition = e + "ms cubic-bezier(0.77, 0, 0.175, 1)"
                                }
                            }
                        },
                        X = Object.assign({
                            getSwiper: m
                        }, W),
                        Z = Object.assign({
                            getSwiper: h
                        }, W),
                        H = t.slice().reverse(),
                        J = [H[H.length - 1]],
                        U = H.splice(0, H.length - 1),
                        V = J.concat(U),
                        Q = Object(n.useRef)(),
                        K = Object(r.e)({
                            ref: Q,
                            from: {
                                opacity: 0,
                                transform: "translate3d(-10%,0,0)"
                            },
                            to: {
                                opacity: 1,
                                transform: "translate3d(0%,0,0)"
                            },
                            config: {
                                duration: 1200,
                                easing: u()(.77, 0, .175, 1)
                            }
                        }),
                        $ = Object(n.useRef)(),
                        _ = Object(r.e)({
                            ref: $,
                            from: {
                                transform: "translate3d(101%, 0, 0)"
                            },
                            to: {
                                transform: "translate3d(0%, 0, 0)"
                            },
                            config: {
                                duration: 1200,
                                easing: u()(.77, 0, .175, 1)
                            }
                        }),
                        ee = Object(n.useRef)(),
                        te = Object(r.e)({
                            ref: ee,
                            from: {
                                transform: "translate3d(-90%, 0, 0)"
                            },
                            to: {
                                transform: "translate3d(0%, 0, 0)"
                            },
                            config: {
                                duration: 1200,
                                easing: u()(.77, 0, .175, 1)
                            }
                        }),
                        ie = Object(n.useRef)(),
                        ne = Object(r.e)({
                            ref: ie,
                            from: {
                                opacity: 0
                            },
                            to: {
                                opacity: 1
                            },
                            config: {
                                duration: 1e3
                            }
                        }),
                        ae = Object(n.useRef)(),
                        oe = (Object(r.e)({
                            ref: ae,
                            from: {
                                opacity: 0
                            },
                            to: {
                                opacity: 1
                            },
                            config: {
                                duration: 1e3
                            }
                        }), Object(n.useRef)()),
                        re = Object(r.e)({
                            ref: oe,
                            from: {
                                opacity: 0
                            },
                            to: {
                                opacity: 1
                            },
                            config: {
                                duration: 1e3
                            }
                        }),
                        le = Object(n.useRef)(),
                        me = Object(r.e)({
                            ref: le,
                            from: {
                                transform: "scaleX(0)"
                            },
                            to: {
                                transform: "scaleX(1)"
                            },
                            config: {
                                duration: 500,
                                easing: u()(.77, 0, .175, 1)
                            }
                        }),
                        de = i.split(" "),
                        se = Object(n.useRef)(),
                        ce = Object(r.g)(de.length, {
                            ref: se,
                            to: {
                                y: 0,
                                rotate: 0,
                                opacity: 1
                            },
                            from: {
                                rotate: 5,
                                y: 30,
                                opacity: 0
                            },
                            config: {
                                mass: 10,
                                tension: 1e3,
                                friction: 200
                            }
                        });
                    Object(r.d)(!I.shouldPlay && I.finished ? [Q, $, ee, se, ae, le, ie, oe] : [], [0, .5, .5, 1, 1, 1.5, 2, 3]);
                    var pe = Object(r.e)({
                        from: {
                            transform: "translate3d(0%, 0, 0)"
                        },
                        to: {
                            transform: "translate3d(100%, 0, 0)"
                        },
                        config: {
                            duration: 1200,
                            easing: u()(.785, .135, .15, .86)
                        }
                    });
                    return a.a.createElement(E, null, a.a.createElement(q, {
                        style: pe
                    }), a.a.createElement(C, null, a.a.createElement(M, {
                        style: ne,
                        mobile: !1
                    }, a.a.createElement(x.a, null)), a.a.createElement(O, null, a.a.createElement(f.a, {
                        speed: 4
                    }, a.a.createElement(M, {
                        style: ne,
                        mobile: !0
                    }, a.a.createElement(x.a, null)), a.a.createElement(r.a.h1, null, ce.map((function(e, t) {
                        var i = e.rotate,
                            n = e.y,
                            o = function(e, t) {
                                if (null == e) return {};
                                var i, n, a = {},
                                    o = Object.keys(e);
                                for (n = 0; n < o.length; n++) i = o[n], t.indexOf(i) >= 0 || (a[i] = e[i]);
                                return a
                            }(e, ["rotate", "y"]);
                        return a.a.createElement(F, {
                            key: [t],
                            style: Object.assign({}, o, {
                                transform: Object(r.c)([n, i], (function(e, t) {
                                    return "translateY(" + e + "px) rotate(" + t + "deg)"
                                }))
                            })
                        }, de[t], " ")
                    })), a.a.createElement(k, {
                        style: me
                    })))), a.a.createElement(R, {
                        style: re
                    }, t.length > 1 && a.a.createElement(a.a.Fragment, null, a.a.createElement(A, {
                        onClick: function() {
                            return null !== l && (s.slideNext(), setTimeout((function() {
                                l.slidePrev()
                            }), 1e3)), void v((y + (t.length - 1)) % t.length)
                        }
                    }, a.a.createElement(b.a, null)), a.a.createElement(G, {
                        onClick: function() {
                            return null !== l && (s.slidePrev(), setTimeout((function() {
                                l.slideNext()
                            }), 500)), void v((y + 1) % t.length)
                        }
                    }, a.a.createElement(j.a, null)))), a.a.createElement(N, null, Y.map((function(e) {
                        e.item;
                        var t = e.props,
                            i = e.key;
                        return a.a.createElement(r.a.p, {
                            key: i,
                            style: Object.assign({}, t)
                        })
                    }))), a.a.createElement(T, null, a.a.createElement(B, {
                        style: _
                    }, a.a.createElement(P, {
                        style: te
                    }, a.a.createElement(f.a, {
                        speed: 10,
                        position: "fill"
                    }, a.a.createElement(D, null, a.a.createElement(c.a, X, t.map((function(e, t) {
                        return a.a.createElement("div", {
                            key: t
                        }, a.a.createElement(S, {
                            className: "front-swiper-image",
                            key: t,
                            fluid: e.imageFront.image.imageFile.childImageSharp.fluid,
                            alt: e.imageFront.image.alt,
                            loading: "eager"
                        }))
                    }))))))))), a.a.createElement(L, {
                        style: K
                    }, a.a.createElement(z, null, a.a.createElement(c.a, Z, V.map((function(e, t) {
                        return a.a.createElement("div", {
                            key: t
                        }, a.a.createElement(S, {
                            className: "front-swiper-image",
                            key: t,
                            fluid: e.imageBack.image.imageFile.childImageSharp.fluid,
                            alt: e.imageBack.image.alt,
                            loading: "eager"
                        }))
                    }))))))
                },
                E = l.d.section.withConfig({
                    displayName: "Outer",
                    componentId: "lo3l4u-0"
                })(["position:relative;overflow:hidden;width:100vw;height:100vh;height:calc(var(--vh,1vh) * 100);@media (max-width:1200px){height:100vh;}"]),
                C = l.d.section.withConfig({
                    displayName: "Inner",
                    componentId: "lo3l4u-1"
                })(["position:relative;height:100%;display:flex;align-items:center;margin:0 auto;width:67%;z-index:2;@media (max-width:1260px){width:85%;}@media (max-width:800px){width:100%;padding:0 20px;}"]),
                M = Object(l.d)(r.a.div).withConfig({
                    displayName: "Logo",
                    componentId: "lo3l4u-2"
                })(["display:", ";position:absolute;top:20%;left:0;transform:translateX(-30%);z-index:10;@media (max-width:1260px){transform:translateX(0);}@media (max-width:800px){display:", ";top:-120%;}> div{@media (max-width:800px){transform:translate3d(0,0,0) !important;}}svg{width:30rem;@media (max-width:1000px){width:35rem;}@media (max-width:650px){width:260px;}}"], (function(e) {
                    return e.mobile ? "none" : "block"
                }), (function(e) {
                    return e.mobile ? "block" : "none"
                })),
                O = l.d.div.withConfig({
                    displayName: "Heading",
                    componentId: "lo3l4u-3"
                })(["position:relative;font-size:10rem;width:100%;max-width:70rem;color:#fff;word-wrap:normal;z-index:10;@media (max-width:800px){width:100%;height:50%;}h1{font-size:10rem;letter-spacing:-0.2rem;@media (max-width:800px){margin-top:50%;transform:translateY(-50%);}@media (max-width:650px){font-size:7.8rem;margin-top:50%;transform:translateY(-50%);}@media (max-width:380px){font-size:7rem;width:100%;}}"]),
                k = Object(l.d)(r.a.div).withConfig({
                    displayName: "Line",
                    componentId: "lo3l4u-4"
                })(["position:absolute;bottom:-30%;left:0;width:5.7rem;height:1px;background-color:#fff;transform-origin:left;@media (max-width:800px){bottom:-5%;}"]),
                N = l.d.div.withConfig({
                    displayName: "SlideText",
                    componentId: "lo3l4u-5"
                })(["position:absolute;top:5vh;right:-1.8rem;transform:translateX(calc(100% + 1.8rem)) rotate(90deg);transform-origin:left top;z-index:2;@media (max-width:800px){top:initial;right:8%;bottom:2.5%;width:100%;text-align:right;transform:translateX(0) rotate(0);height:42px;overflow:hidden;z-index:10;}p{font-family:", ";font-weight:400;font-size:1.2rem;letter-spacing:0.4rem;line-height:3;text-transform:uppercase;@media (max-width:800px){font-size:2rem;}color:#fff;}"], (function(e) {
                    return e.theme.fonts.maison
                })),
                L = Object(l.d)(r.a.div).withConfig({
                    displayName: "ImageBackContainer",
                    componentId: "lo3l4u-6"
                })(["position:absolute;top:0;left:0;width:100vw;height:90vh;overflow:hidden;pointer-events:none;will-change:transform;z-index:1;@media (max-width:800px){display:none;}"]),
                z = l.d.div.withConfig({
                    displayName: "ImageBack",
                    componentId: "lo3l4u-7"
                })(["position:absolute;top:0;left:0;width:100%;height:100%;will-change:transform;&::before{content:'';position:absolute;display:block;width:100%;height:100%;background-color:rgba(0,0,0,0.65);z-index:5;}.swiper-wrapper{height:90vh;will-change:transform;transition:transform 1.2s cubic-bezier(0.77,0,0.175,1);}.swiper-slide,.swiper-slide-duplicate{width:100%;height:100%;overflow:hidden;}"]),
                S = Object(l.d)(d.a).withConfig({
                    displayName: "GatsbyImage",
                    componentId: "lo3l4u-8"
                })(["width:100%;height:100%;will-change:transform;img{opacity:1 !important;}"]),
                T = l.d.section.withConfig({
                    displayName: "ImageFrontContainer",
                    componentId: "lo3l4u-9"
                })(["position:absolute;bottom:5vh;right:0;width:56.5%;height:90vh;overflow:hidden;pointer-events:none;transform-origin:right;overflow:hidden;z-index:5;@media (max-width:800px){width:100%;height:100%;bottom:0;}"]),
                B = Object(l.d)(r.a.div).withConfig({
                    displayName: "ImageFrontOuter",
                    componentId: "lo3l4u-10"
                })(["position:absolute;top:0;left:0;width:100%;height:100%;will-change:transform;overflow:hidden;> div{@media (max-width:800px){transform:translate3d(0,0,0) !important;}}"]),
                P = Object(l.d)(r.a.div).withConfig({
                    displayName: "ImageFrontInner",
                    componentId: "lo3l4u-11"
                })(["position:absolute;top:0;left:0;width:100%;height:100%;will-change:transform;"]),
                D = l.d.div.withConfig({
                    displayName: "ImageFront",
                    componentId: "lo3l4u-12"
                })(["position:absolute;top:0;left:0;width:100%;height:100%;background-color:#000;@media (max-width:1200px){height:95vh;}@media (max-width:800px){&::before{content:'';position:absolute;display:block;width:100%;height:95vh;z-index:5;}}.swiper-wrapper{height:90vh;will-change:transform;transition:transform 1.2s cubic-bezier(0.77,0,0.175,1);@media (max-width:1200px){height:95vh;}}.swiper-slide,.swiper-slide-duplicate{overflow:hidden;width:100%;height:100%;@media (max-width:800px){opacity:0.35;}}"]),
                R = Object(l.d)(r.a.nav).withConfig({
                    displayName: "Arrows",
                    componentId: "lo3l4u-13"
                })(["position:absolute;display:flex;align-items:center;bottom:11.5%;right:-1.8rem;transform:translateX(100%);z-index:20;@media (max-width:800px){bottom:10%;right:5%;transform:translateX(0);}svg{width:12px;height:23px;fill:#fff;@media (max-width:800px){width:18px;height:33px;}}div{display:flex;align-items:center;justify-content:center;cursor:pointer;padding:1.2rem;@media (max-width:800px){padding:1.2rem 2rem;}}"]),
                A = l.d.div.withConfig({
                    displayName: "ArrowLeft",
                    componentId: "lo3l4u-14"
                })([""]),
                G = l.d.div.withConfig({
                    displayName: "ArrowRight",
                    componentId: "lo3l4u-15"
                })([""]),
                F = Object(l.d)(r.a.span).withConfig({
                    displayName: "Word",
                    componentId: "lo3l4u-16"
                })(["display:inline-block;transform-origin:left bottom;opacity:0;will-change:transform;"]),
                q = Object(l.d)(r.a.aside).withConfig({
                    displayName: "Wipe",
                    componentId: "lo3l4u-17"
                })(["position:absolute;top:0;left:0;height:100vh;height:calc(var(--vh,1vh) * 100);width:100vw;background-color:", ";z-index:50;"], (function(e) {
                    return e.theme.colours.darkGrey
                })),
                Y = i("frfV"),
                W = i("xxkJ"),
                X = l.d.div.withConfig({
                    displayName: "Outer",
                    componentId: "pe9b8u-0"
                })(["position:relative;display:flex;flex-wrap:wrap;justify-content:space-between;margin:0 auto;padding:17rem 16.5%;@media (max-width:1260px){padding:17rem 12.5%;}@media (max-width:650px){padding:65px 30px;}"]),
                Z = l.d.div.withConfig({
                    displayName: "IntroBlock",
                    componentId: "pe9b8u-1"
                })(["width:100%;margin-bottom:2.5rem;@media (max-width:767px){width:100%;}h2{width:55%;color:", ";color:var(--primary);font-size:4rem;font-family:", ";line-height:1.25;margin-bottom:4.5rem;@media (max-width:767px){width:100%;font-size:28px;margin-bottom:15px;}}p{display:flex;color:", ";color:var(--primary);font-family:", ";font-weight:200;line-height:1.2;width:100%;}"], (function(e) {
                    return e.theme.colours.darkGrey
                }), (function(e) {
                    return e.theme.fonts.butler
                }), (function(e) {
                    return e.theme.colours.darkGrey
                }), (function(e) {
                    return e.theme.fonts.maison
                })),
                H = l.d.span.withConfig({
                    displayName: "SmallTitle",
                    componentId: "pe9b8u-2"
                })(["display:block;display:flex;color:", ";color:var(--primary);font-family:", ";font-weight:400;font-size:1.2rem;letter-spacing:0.4rem;line-height:2;text-transform:uppercase;margin-bottom:4.5rem;@media (max-width:1000px){font-size:1.8rem;}&:before{content:'';flex-shrink:0;display:inline-block;background:", ";width:0.8rem;height:0.8rem;margin-right:1.5rem;margin-top:0.6rem;@media (max-width:1000px){margin-top:1.2rem;width:1rem;height:1rem;}}"], (function(e) {
                    return e.theme.colours.darkGrey
                }), (function(e) {
                    return e.theme.fonts.maison
                }), (function(e) {
                    return e.theme.colours.orange
                })),
                J = l.d.div.withConfig({
                    displayName: "BlockText",
                    componentId: "pe9b8u-3"
                })([".fade-wrapper{display:flex;align-items:baseline;@media (max-width:767px){flex-direction:column;margin-bottom:14rem;}}p{width:62%;max-width:70rem;color:", ";color:var(--primary);font-family:", ";font-weight:200;font-size:1.5rem;line-height:2;white-space:pre-wrap;@media (max-width:767px){font-size:16px;width:100%;}}"], (function(e) {
                    return e.theme.colours.darkGrey
                }), (function(e) {
                    return e.theme.fonts.maison
                })),
                U = l.d.div.withConfig({
                    displayName: "Line",
                    componentId: "pe9b8u-4"
                })(["background:", ";height:1px;width:5.5rem;margin-right:230px;@media (max-width:767px){margin:30px 0 50px 0;}"], (function(e) {
                    return e.theme.colours.lightGrey
                })),
                V = function(e) {
                    var t = e.smallTitle,
                        i = e.title,
                        n = e.text;
                    return a.a.createElement(X, null, a.a.createElement(Z, null, a.a.createElement(H, null, a.a.createElement(W.a, null, t)), a.a.createElement(W.a, null, a.a.createElement("h2", null, i)), a.a.createElement(J, null, a.a.createElement(W.a, null, a.a.createElement(U, null), a.a.createElement("p", null, n)))), a.a.createElement(Y.a, {
                        bottomOffset: "200"
                    }))
                },
                Q = i("Dygr"),
                K = i("Oz93"),
                $ = i("ZXdF"),
                _ = l.d.div.withConfig({
                    displayName: "Outer",
                    componentId: "sc-1nh1klp-0"
                })(["position:relative;padding:0 0 0 16.5%;@media (max-width:1260px){padding:0 12.5%;}@media (max-width:650px){padding:0 0 0;}> .fade-wrapper{opacity:1 !important;}"]),
                ee = l.d.p.withConfig({
                    displayName: "SmallTitle",
                    componentId: "sc-1nh1klp-1"
                })(["display:block;display:flex;position:absolute;left:5%;top:65%;color:", ";color:var(--primary);font-family:", ";font-weight:400;line-height:1;letter-spacing:0.4rem;text-transform:uppercase;font-size:1.2rem;transform:rotate(-90deg);@media (max-width:800px){display:none;}&:before{content:'';display:inline-block;background:", ";width:1rem;height:1rem;margin-right:2rem;}"], (function(e) {
                    return e.theme.colours.darkGrey
                }), (function(e) {
                    return e.theme.fonts.maison
                }), (function(e) {
                    return e.theme.colours.orange
                })),
                te = l.d.div.withConfig({
                    displayName: "HeadingWrapper",
                    componentId: "sc-1nh1klp-2"
                })(["display:flex;align-items:center;width:50%;@media (max-width:767px){position:absolute;top:0;right:0;transform:translateX(-50%);}@media (max-width:350px){transform:translateX(-60%);}"]),
                ie = l.d.div.withConfig({
                    displayName: "ServicesBlock",
                    componentId: "sc-1nh1klp-3"
                })(["position:relative;width:100%;display:flex;flex-wrap:wrap;@media (max-width:767px){width:100%;}h2{width:100%;font-family:", ";font-size:9rem;line-height:0.95;color:", ";transform:rotate(-90deg) translate(35%,35%);@media (max-width:1400px){font-size:7rem;}@media (max-width:767px){font-size:6.5rem;}}"], (function(e) {
                    return e.theme.fonts.butler
                }), (function(e) {
                    return e.theme.colours.orange
                })),
                ne = l.d.div.withConfig({
                    displayName: "WrapImgOne",
                    componentId: "sc-1nh1klp-4"
                })(["position:relative;width:40%;overflow:hidden;&::before{content:'';display:block;padding-bottom:120%;}@media (max-width:767px){width:72.5%;}"]),
                ae = l.d.div.withConfig({
                    displayName: "WrapImgTwo",
                    componentId: "sc-1nh1klp-5"
                })(["position:relative;width:60%;overflow:hidden;&::before{content:'';display:block;padding-bottom:77%;}@media (max-width:767px){width:100%;}"]),
                oe = l.d.div.withConfig({
                    displayName: "WrapItems",
                    componentId: "sc-1nh1klp-6"
                })(["width:40%;padding:10rem 0 0.5rem 3.5rem;display:flex;flex-direction:column;justify-content:center;@media (max-width:767px){width:100%;padding:10rem 8rem;}ul{margin-left:0;margin-bottom:5rem;}"]),
                re = Object(l.d)(r.a.li).withConfig({
                    displayName: "ServiceItem",
                    componentId: "sc-1nh1klp-7"
                })(["color:", ";color:var(--primary);font-family:", ";font-weight:400;font-size:1.5rem;text-transform:uppercase;list-style:none;letter-spacing:0.2rem;margin-bottom:2.5rem;transform:rotate(0);@media (max-width:767px){font-size:1.8rem;}"], (function(e) {
                    return e.theme.colours.darkGrey
                }), (function(e) {
                    return e.theme.fonts.maison
                })),
                le = function(e) {
                    var t = e.title,
                        i = e.smallTitle,
                        o = e.imageOne,
                        l = e.imageTwo,
                        m = e.serviceItem,
                        d = e.buttonLabel,
                        s = e.buttonLink,
                        c = Object(n.useRef)(),
                        p = (Object(n.useRef)(), Object(n.useState)(!1)),
                        h = p[0],
                        u = p[1],
                        g = Object(r.g)(m.length, {
                            opacity: h ? 1 : 0,
                            from: {
                                opacity: 0
                            }
                        });
                    return a.a.createElement(_, null, a.a.createElement(ee, null, i), a.a.createElement(ie, null, a.a.createElement(ne, null, a.a.createElement(K.a, {
                        fluid: o.imageFile.childImageSharp.fluid
                    })), a.a.createElement(te, null, a.a.createElement(f.a, {
                        speed: "5"
                    }, a.a.createElement("h2", null, t))), a.a.createElement(oe, null, a.a.createElement(Q.a, {
                        element: c.current,
                        toggle: h,
                        setToggle: u
                    }, a.a.createElement("ul", {
                        ref: c
                    }, g.map((function(e, t) {
                        var i = e.opacity;
                        return a.a.createElement(re, {
                            key: t,
                            style: {
                                opacity: i
                            }
                        }, m[t].title)
                    }))), a.a.createElement($.a, {
                        type: "link",
                        to: s.slug,
                        text: d
                    }))), a.a.createElement(ae, null, a.a.createElement(K.a, {
                        fluid: l.imageFile.childImageSharp.fluid
                    }))))
                },
                me = function(e) {
                    var t = e.projects,
                        i = Object(n.useRef)(),
                        o = Object(n.useState)(!1),
                        l = o[0],
                        m = o[1],
                        d = Object(n.useState)(0),
                        s = d[0],
                        h = d[1],
                        u = Object(n.useState)(null),
                        f = u[0],
                        g = u[1],
                        w = Object(n.useState)(0),
                        x = (w[0], w[1], Object(n.useRef)()),
                        y = Object(r.e)({
                            ref: x,
                            from: {
                                transform: "rotate(5deg)",
                                opacity: 0
                            },
                            to: {
                                transform: "rotate(0deg)",
                                opacity: 1
                            },
                            config: {
                                mass: 5,
                                tension: 1200,
                                friction: 200
                            }
                        }),
                        v = Object(n.useRef)(),
                        I = Object(r.e)({
                            ref: v,
                            from: {
                                transform: "translate3d(0, 101%, 0)"
                            },
                            to: {
                                transform: "translate3d(0, 0%, 0)"
                            },
                            config: r.b.slow
                        }),
                        E = Object(n.useRef)(),
                        C = Object(r.e)({
                            ref: E,
                            from: {
                                transform: "translate3d(0, -101%, 0)"
                            },
                            to: {
                                transform: "translate3d(0, 0%, 0)"
                            },
                            config: r.b.slow
                        }),
                        M = Object(r.h)(t[s], (function(e) {
                            return e.title
                        }), {
                            from: {
                                position: "absolute",
                                opacity: 0
                            },
                            enter: {
                                opacity: 1
                            },
                            leave: {
                                opacity: 0
                            }
                        });
                    Object(r.d)(l ? [v, E, x] : [], [0, 0, .5]);
                    var O = {
                            Swiper: p.c,
                            slidesPerView: "auto",
                            loop: t.length > 1,
                            centeredSlides: !0,
                            speed: 1e3,
                            threshold: t.length > 1 ? 20 : 9999,
                            spaceBetween: 30,
                            loopedSlides: t.length > 1 ? 5 : 0
                        },
                        k = function() {
                            null !== f && f.slidePrev()
                        },
                        N = function() {
                            null !== f && f.slideNext()
                        };
                    return Object(n.useEffect)((function() {
                        null !== f && f.on("slideChangeTransitionEnd", (function() {
                            return h(f.realIndex)
                        }))
                    }), [f]), a.a.createElement(de, {
                        ref: i
                    }, a.a.createElement(Q.a, {
                        element: i.current,
                        toggle: l,
                        setToggle: m
                    }), t.length > 1 && a.a.createElement(ve, null, a.a.createElement(je, null, a.a.createElement(Ee, {
                        onClick: function() {
                            return N()
                        }
                    }), a.a.createElement(Ce, {
                        onClick: function() {
                            return k()
                        }
                    }))), a.a.createElement(se, null, a.a.createElement(ue, {
                        style: y
                    }, "In development"), a.a.createElement(fe, null, M.map((function(e) {
                        var t = e.item,
                            i = e.key,
                            n = e.props;
                        return a.a.createElement(r.a.span, {
                            key: i,
                            style: Object.assign({}, n)
                        }, t.title, a.a.createElement("br", null), t.projectFields.hero.address)
                    }))), a.a.createElement(Me, null, a.a.createElement($.a, {
                        type: "link",
                        text: "View project",
                        to: "projects/" + t[s].slug + "/"
                    })), t.length > 1 && a.a.createElement(xe, null, a.a.createElement(ye, {
                        onClick: function() {
                            return k()
                        }
                    }, a.a.createElement(b.a, null)), a.a.createElement(be, {
                        onClick: function() {
                            return N()
                        }
                    }, a.a.createElement(j.a, null)))), a.a.createElement(ce, null, a.a.createElement(pe, {
                        style: I
                    }, a.a.createElement(he, {
                        style: C
                    }, a.a.createElement(c.a, Object.assign({
                        getSwiper: g
                    }, O), t.map((function(e, t) {
                        return a.a.createElement("div", {
                            key: t
                        }, a.a.createElement(ge, null, a.a.createElement(we, {
                            fluid: e.projectFields.hero.image.imageFile.childImageSharp.fluid,
                            alt: e.projectFields.hero.image.altText,
                            backgroundColor: "#242424",
                            loading: "eager"
                        })))
                    })))))))
                },
                de = l.d.div.withConfig({
                    displayName: "Outer",
                    componentId: "sc-16e1gq1-0"
                })(["position:relative;display:flex;margin:15vw 0;@media (max-width:650px){margin-top:22vw;}.swiper-container{width:100%;img{opacity:1 !important;}}.swiper-slide{width:65%;transition:opacity 0.6s ease;background-color:", ";@media (max-width:767px){width:calc(100% - 118px);}&::before{content:'';display:block;padding-bottom:100%;}}.swiper-slide-prev,.swiper-slide-next,.swiper-slide-duplicate-prev,.swiper-slide-duplicate-next{opacity:0.2;}.swiper-slide-active{opacity:1;}.swiper-wrapper{transition-timing-function:cubic-bezier(0.42,0,0.58,1);will-change:transform;}"], (function(e) {
                    return e.theme.colours.darkGrey
                })),
                se = l.d.div.withConfig({
                    displayName: "Inner",
                    componentId: "sc-16e1gq1-1"
                })(["position:absolute;display:flex;flex-direction:column;justify-content:center;top:0;right:0;width:calc(40% + 30px);padding-left:7.5rem;height:100%;margin:0 auto;background-color:var(--secondary);transition:background 0.8s linear;z-index:5;@media (max-width:767px){position:relative;width:100%;padding:0 0 0 8rem;background-color:transparent;z-index:1;}"]),
                ce = l.d.div.withConfig({
                    displayName: "CarouselWrapper",
                    componentId: "sc-16e1gq1-2"
                })(["position:relative;width:70%;overflow:hidden;@media (max-width:767px){position:absolute;width:100%;top:14rem;left:0;z-index:5;}"]),
                pe = Object(l.d)(r.a.div).withConfig({
                    displayName: "CarouselOuter",
                    componentId: "sc-16e1gq1-3"
                })(["position:relative;top:0;left:0%;width:100%;overflow:hidden;"]),
                he = Object(l.d)(r.a.div).withConfig({
                    displayName: "CarouselInner",
                    componentId: "sc-16e1gq1-4"
                })(["position:relative;top:0;left:0%;width:100%;"]),
                ue = Object(l.d)(r.a.h2).withConfig({
                    displayName: "Title",
                    componentId: "sc-16e1gq1-5"
                })(["position:absolute;top:20%;left:-29%;font-size:9.5rem;color:", ";transform-origin:top left;white-space:nowrap;pointer-events:none;letter-spacing:-0.2rem;z-index:5;@media (max-width:1450px){font-size:7.5rem;}@media (max-width:1150px){font-size:6.5rem;}@media (max-width:767px){position:relative;font-size:6.5rem;top:initial;left:initial;margin-bottom:6rem;}@media (max-width:400px){font-size:6rem;}@media (max-width:350px){font-size:5rem;}"], (function(e) {
                    return e.theme.colours.orange
                })),
                fe = l.d.p.withConfig({
                    displayName: "ProjectTitle",
                    componentId: "sc-16e1gq1-6"
                })(["font-family:", ";font-weight:400;font-size:1.2rem;text-transform:uppercase;letter-spacing:0.4rem;color:", ";line-height:2;margin:8vw 0 4vw;@media (max-width:767px){font-size:1.8rem;margin:90vw 0 4vw;}"], (function(e) {
                    return e.theme.fonts.maison
                }), (function(e) {
                    return e.theme.colours.darkGrey
                })),
                ge = Object(l.d)(r.a.div).withConfig({
                    displayName: "ImageContainer",
                    componentId: "sc-16e1gq1-7"
                })(["position:absolute;top:0;left:0;width:100%;height:100%;"]),
                we = Object(l.d)(d.a).withConfig({
                    displayName: "Image",
                    componentId: "sc-16e1gq1-8"
                })(["top:0;left:0;width:100%;height:100%;"]),
                xe = Object(l.d)(r.a.nav).withConfig({
                    displayName: "Arrows",
                    componentId: "sc-16e1gq1-9"
                })(["position:absolute;display:flex;align-items:center;top:12%;left:0;transform:translateX(100%);z-index:20;@media (max-width:1450px){top:8%;}@media (max-width:1000px){top:5%;}@media (max-width:767px){top:8%;left:-1.2rem;}svg{width:12px;height:23px;fill:", ";}div{display:flex;align-items:center;justify-content:center;cursor:pointer;padding:1.2rem;}"], (function(e) {
                    return e.theme.colours.darkGrey
                })),
                ye = l.d.div.withConfig({
                    displayName: "ArrowLeft",
                    componentId: "sc-16e1gq1-10"
                })([""]),
                be = l.d.div.withConfig({
                    displayName: "ArrowRight",
                    componentId: "sc-16e1gq1-11"
                })([""]),
                ve = l.d.nav.withConfig({
                    displayName: "SwiperOverlayArrows",
                    componentId: "sc-16e1gq1-12"
                })(["position:absolute;top:0;left:0;width:60%;height:100%;@media (max-width:1000px){pointer-events:none;}"]),
                je = l.d.nav.withConfig({
                    displayName: "SwiperOverlayArrowsInner",
                    componentId: "sc-16e1gq1-13"
                })(["position:absolute;top:0;right:30px;width:65%;height:100%;@media (max-width:767px){display:none;pointer-events:none;}"]),
                Ie = l.d.figure.withConfig({
                    displayName: "SwiperArrow",
                    componentId: "sc-16e1gq1-14"
                })(["position:absolute;top:0;width:50%;height:100%;z-index:5;"]),
                Ee = Object(l.d)(Ie).withConfig({
                    displayName: "SwiperNext",
                    componentId: "sc-16e1gq1-15"
                })(["right:0;cursor:url('data:image/svg+xml;base64,PHN2ZyB2ZXJzaW9uPSIxLjIiIHdpZHRoPSIxMDBweCIgYmFzZVByb2ZpbGU9InRpbnkiIGlkPSJMYXllcl8xIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHhtbG5zOnhsaW5rPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5L3hsaW5rIgoJIHg9IjBweCIgeT0iMHB4IiB2aWV3Qm94PSIwIDAgMTI3LjkgNjEuMSIgeG1sOnNwYWNlPSJwcmVzZXJ2ZSI+CjxwYXRoIGZpbGw9IiNENTY1MUIiIGQ9Ik0wLDMyLjloMTE4LjZjLTguMyw4LjMtMTYuNCwxNi41LTI0LjUsMjQuNmMxLjIsMS4yLDIuNCwyLjMsMy42LDMuNWMwLjEtMC4xLDAuMy0wLjMsMC40LTAuNQoJYzkuOC05LjgsMTkuNS0xOS41LDI5LjMtMjkuM2MwLjItMC4yLDAuNC0wLjMsMC42LTAuNXYtMC4xYy0xMC0xMC0yMC4xLTIwLjEtMzAuMS0zMC4xYy0wLjEtMC4xLTAuMi0wLjMtMC4zLTAuNGgtMC4xCgljLTEuMSwxLjItMi4zLDIuNC0zLjYsMy43YzguMiw4LjIsMTYuNCwxNi40LDI0LjUsMjQuNUgwVjMyLjl6Ii8+Cjwvc3ZnPgo=') 100 0,pointer;"]),
                Ce = Object(l.d)(Ie).withConfig({
                    displayName: "SwiperPrev",
                    componentId: "sc-16e1gq1-16"
                })(["left:0%;cursor:url('data:image/svg+xml;base64,PHN2ZyB2ZXJzaW9uPSIxLjIiIHdpZHRoPSIxMDBweCIgYmFzZVByb2ZpbGU9InRpbnkiIGlkPSJMYXllcl8xIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHhtbG5zOnhsaW5rPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5L3hsaW5rIgoJIHg9IjBweCIgeT0iMHB4IiB2aWV3Qm94PSIwIDAgMTI3LjkgNjEuMSIgeG1sOnNwYWNlPSJwcmVzZXJ2ZSI+CjxwYXRoIGZpbGw9IiNENTY1MUIiIGQ9Ik0xMjgsMjguMUg5LjRjOC4zLTguMywxNi40LTE2LjUsMjQuNS0yNC42Yy0xLjItMS4yLTIuNC0yLjMtMy42LTMuNWMtMC4xLDAuMS0wLjMsMC4zLTAuNCwwLjUKCWMtOS44LDkuOC0xOS41LDE5LjUtMjkuMywyOS4zQzAuNCwzMCwwLjIsMzAuMSwwLDMwLjN2MC4xYzEwLDEwLDIwLjEsMjAuMSwzMC4xLDMwLjFjMC4xLDAuMSwwLjIsMC4zLDAuMywwLjRoMC4xCgljMS4xLTEuMiwyLjMtMi40LDMuNi0zLjdDMjUuOSw0OS4xLDE3LjgsNDEsOS42LDMyLjhIMTI4VjI4LjF6Ii8+Cjwvc3ZnPgo=') 100 0,pointer;"]),
                Me = l.d.div.withConfig({
                    displayName: "ButtonWrapper",
                    componentId: "sc-16e1gq1-17"
                })(["@media (max-width:767px){margin-top:10rem;}"]),
                Oe = i("vrFN");
            i.d(t, "query", (function() {
                return ke
            }));
            t.default = function(e) {
                var t = e.data,
                    i = e.pageContext;
                return a.a.createElement(o.a, null, a.a.createElement(Oe.a, Object.assign({
                    pageTitle: i.title
                }, t.wordPress.pageBy.seo)), a.a.createElement(I, t.wordPress.pageBy.homeFields.hero), a.a.createElement(V, t.wordPress.pageBy.homeFields.intro), a.a.createElement(le, t.wordPress.pageBy.homeFields.services), a.a.createElement(me, {
                    projects: t.wordPress.pageBy.homeFields.latestProjects
                }))
            };
            var ke = "3230381867"
        }
    }
]);
//# sourceMappingURL=component---src-templates-home-js-99c36f5bafea86323293.js.map