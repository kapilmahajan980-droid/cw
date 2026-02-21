import React, { useEffect, useState } from 'react';

type ManifestEntry = string | { src: string; alt?: string; name?: string };

const builtinTop = [
  { name: 'Brightso', logo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuALZT2zCcD2YbVxYak9dPwrKf8Lqlk2BLMwVVKuhv3QRFu4ovcYIDcxlj3rHDJsw9qdmTb6WHX94nlrYukoYPfU7KES6VS0OsavavWWSExixze5ogGBEwel8nRh8eFSheOFhQu5Zv5APSj_I4XNwVT0u7Cx0BhFnTYlDfOvc85KVACpGmzdp9Chwvsfd3jnva05CROUXXHVgDG0-MXUhQ9EJtJ6M1uBVknD6zQxzHOziXWExHleUPQwve8J9pilsmW73FswX1sU1Fse' },
  { name: 'LPU', logo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDu-XV-C4uQEr159fzYoD5lTtbK2z0TV_VGnWzE1edd_yjOgCfvVIXWWxbPR61PUUTrdfXO04YXk8l-ObFzqKIDoO-iYQBflAoJRwV9YqI_L7y_QIMitNYStny5WCg-WtbfaCYRkaGEZb1QYQbdtYCjqUXMC41AciJkeG33hUfP70LIjZyqO-Gu7_nO5vZKwCY0vsixkbw6TGV1XKClNE891DibkQ_ugVVn4EzkJOlbQUPKGbo4T4g3hAY8fwRigCWHX4dGXQGge95V' },
  { name: 'Trae AI', logo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAGZ5QEn1EL4phyS3_BlmPmS8r8VoYEb5JVGtoCwGiar2YjXtqcf7kuzENYxJkR1wswHRBj3IXWON1rXjRLGWz41onrEyhOrD6nca-geJK70Y5ucUyLPU4c_7JDMvtNBcMd7ovgVihq2dJijYipROH4fsTEemto69hOshv3dWkNynq4yTdG8VxSgGZOTsG5kvbTGKkVrcRozaa8nfblJyja_Jn7j5kwaUxvGAQzo59WsoX29mk2qlIo1k2rGwrleb-26FstHYMwoNII' },
  { name: 'Algo University', logo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCOKhoFOEa-Tj3WmCh4P04l42MzxOINFNhkKeregbVtoHy6G4XOVrj_mdroMk_mD84xEmsJQqoyeYZmKq26xB9ZfoiomUd4zDBwGZh8NojC3nzmEdAAbOmwD7cNQ-gBKXgI_xFp-l4Kq68UjGbmx3ARYcZyHD4UW8XkSvTRHqz5kPJ1FGa2spj45ItliDM_jBtLScO6e20WGTJqca_ptA5WsmBw-j3GWlgiNW21I8zfLClfNvtzb5-NZnBuGVF4krbbHqtXFPMzMmVG' },
  { name: 'Final Round AI', logo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB92FHpSKGlqyD8sGhco-M9PdScCbj0IALSbBjYxaAp10FjvnHggWZvVvUMmznK1msK5f8SKrM98pOcfZQYI72FutD1iplkPdpv1EXtpvX_tfmzSncKaeTMNJzIs4cv-A_Wwcdp-zIgKTIy_JMYITQPJ5GbXbIC5MEBeUQFmRLLglEJ2-aIDVcCceMmrJWzKieGQ_Wp04Un8aw9S9Cxlkp8T2kYlwaVPiul0JYJ5016rmzPFgtX_r6agdn0sdehmt3f_g0ygTcpTAbG' },
  { name: 'Saras AI', logo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCS0LA16j9rq6_5rkDwgHCl6iXgZqw-aWgTwcYypJajnJpf5vHKEfY1pdtQa3SJ40qFKgtk53TcxQBK31kTZnqdwiNbnDJD6AZhYzzeF31JlsSKOTfKHZfFHV2nuXCdMHS8382dC0wmpWux3c9ShIcXVmvDTsVsFRj6JQLN-u10aext3k6ROXZtW5g36eurqYqlFb8fUaZV9OrFy9p-4bUE80tTSSM6CtoQJSt-tSvJ40XPTcfahl71kLPMg4q7Ol3pyIXr7HvulefN' },
  { name: 'GeeksforGeeks', logo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA6JGDa8ty838QoALgQqMIA4TXZ04TT20KAQ8lt-Nneq46YHAgar9xR4GHeiIxJnc17wTOgy6IkZ_A-gDEUZD5jvuGApu4_vP8dAvUgjNG4_PQ2QUJXxUIvcgeqQYhfjB9fSxK5RxAC4Mz3wayN4XeDgQjNUkxlwmLL34CL11hElnO47Mp6OrMbEfKx680p7yWfBMfEAPRf12kF6RuDxXW7-Nm83WWQUR0CTm_dismygnzuGKP9qe8glvFxV4I6EZxoAG7fYD1L1wY7' },
  { name: 'Face Check ID', logo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDaBOH095pb60RstD_CdmgUHRkP-p2GjeqbZvq17_ThiPb3rwAWhXt0S1lXnMgBAlCRqa6XWoDmB_VFCvojanDqh6ckkRR8USbXOTw46xIwea5bixDYSnDPCxx1IiVwqGpwOciZi9sfs00y3ZQDAXh1XPeF-OpHxCdEwFiMQmF7sRf9iNyB9zNOQZwZbLb05GOzdfOe-ghaz84rTFeoaZ7cjX-ad98hNVbInwIQIkwvaCEL_DMhbSVGOwK00mH4QRKNr19hIBD7mdQi' },
  { name: 'SoloCabs', logo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAnalwOJJCXWrs2nzrL2M8_vrFYstv_cZ6eH-INw6gfGYHyFuuBQ--rPLixlDRJu-PTNpA-TiefJQXzfWvVyesBHDeiXkcoguox25nhrw0GoK7Pl854QZvvGpkdiSQ8lP-2AEcwAlKlTGebMavrDfUMJ2AjIF43zi1ZoTcs1ALbJJz5cFkQDV0PyF0Y4VoqKbXILO0guYuHYtZh1M2LDs9JwXPmKvRw1WqyP6Si09aFBq0ywFGiDUoi15xvb0Z0j3eG28jofK6sOM5q' },
  { name: 'Bright Future', logo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuALZT2zCcD2YbVxYak9dPwrKf8Lqlk2BLMwVVKuhv3QRFu4ovcYIDcxlj3rHDJsw9qdmTb6WHX94nlrYukoYPfU7KES6VS0OsavavWWSExixze5ogGBEwel8nRh8eFSheOFhQu5Zv5APSj_I4XNwVT0u7Cx0BhFnTYlDfOvc85KVACpGmzdp9Chwvsfd3jnva05CROUXXHVgDG0-MXUhQ9EJtJ6M1uBVknD6zQxzHOziXWExHleUPQwve8J9pilsmW73FswX1sU1Fse' },
];

const Brands: React.FC = () => {
  const [logos, setLogos] = useState<{ src: string; alt?: string }[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);
  const sliderRef = React.useRef<HTMLDivElement>(null);

  useEffect(() => {
    let mounted = true;
    fetch('/assets/brands/brands.json', { cache: 'no-store' })
      .then(res => res.json())
      .then((list: ManifestEntry[]) => {
        if (!mounted) return;
        if (!Array.isArray(list) || list.length === 0) {
          const fallback = builtinTop.map(b => ({ src: b.logo, alt: b.name }));
          setLogos(fallback);
          return;
        }
        const normalized = list.map((item) => {
          if (typeof item === 'string') {
            const isRemote = /^https?:\/\//i.test(item);
            return { src: isRemote ? item : '/assets/brands/' + item, alt: item };
          }
          if (item && typeof item === 'object') {
            let src = item.src || '';
            if (!/^https?:\/\//i.test(src) && !src.startsWith('/')) src = '/assets/brands/' + src;
            return { src, alt: item.alt || item.name || src };
          }
          return null;
        }).filter(Boolean) as { src: string; alt?: string }[];
        setLogos(normalized);
      })
      .catch(() => {
        const fallback = builtinTop.map(b => ({ src: b.logo, alt: b.name }));
        if (mounted) setLogos(fallback);
      });
    return () => { mounted = false };
  }, []);

  // Duplicate logos for seamless loop
  const duplicatedLogos = [...logos, ...logos];

  // Mouse/Touch event handlers for manual scrolling
  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setStartX(e.pageX - (sliderRef.current?.offsetLeft || 0));
    setScrollLeft(sliderRef.current?.scrollLeft || 0);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    e.preventDefault();
    const x = e.pageX - (sliderRef.current?.offsetLeft || 0);
    const walk = (x - startX) * 2;
    if (sliderRef.current) {
      sliderRef.current.scrollLeft = scrollLeft - walk;
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleMouseLeave = () => {
    setIsDragging(false);
  };

  // Touch events for mobile
  const handleTouchStart = (e: React.TouchEvent) => {
    setIsDragging(true);
    setStartX(e.touches[0].pageX - (sliderRef.current?.offsetLeft || 0));
    setScrollLeft(sliderRef.current?.scrollLeft || 0);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging) return;
    const x = e.touches[0].pageX - (sliderRef.current?.offsetLeft || 0);
    const walk = (x - startX) * 2;
    if (sliderRef.current) {
      sliderRef.current.scrollLeft = scrollLeft - walk;
    }
  };

  const handleTouchEnd = () => {
    setIsDragging(false);
  };

  return (
    <section className="py-8 md:py-16 bg-[#cccccc] overflow-hidden" id="brands">
      <style>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-scroll {
          animation: scroll 30s linear infinite;
        }
        .animate-scroll:hover {
          animation-play-state: paused;
        }
      `}</style>
      {/* Premium Heading */}
      <div className="text-center mb-6 md:mb-12">
        <h2 className="text-2xl md:text-5xl font-bold text-slate-900 relative inline-block">
          Brands I've Worked With
          <span className="block h-1 w-16 bg-yellow-500 mx-auto mt-4 rounded-full"></span>
        </h2>
      </div>
      {logos.length === 0 ? (
        <div className="text-center text-gray-500">No brand logos found.</div>
      ) : (
        <div 
          className="relative overflow-hidden cursor-grab active:cursor-grabbing"
          ref={sliderRef}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseLeave}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          <div className={`flex ${isDragging ? '' : 'animate-scroll'}`}>
            {duplicatedLogos.map((logo, index) => (
              <div
                key={index}
                className="flex-shrink-0 mx-1"
              >
                <div className="min-w-[140px] md:min-w-[200px] h-24 md:h-28 bg-white rounded-2xl shadow-sm flex items-center justify-center p-3 overflow-hidden transition duration-300 hover:shadow-md hover:scale-105">
                  <img
                    alt={logo.alt || `brand-${index}`}
                    src={logo.src}
                    className="h-full w-auto object-contain transition duration-300 pointer-events-none"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
};

export default Brands;

