



// Project Slider
var projectSlider = document.querySelector(".project-slider");
var swiper = projectSlider ? new Swiper(projectSlider, {
    spaceBetween: 18,
    slidesPerView: 3,
    speed: 1500,
    loop: false,
    navigation: {
        nextEl: ".project-button-next",
        prevEl: ".project-button-prev",
    },
    breakpoints: {
      809: {
        slidesPerView: 1
      },
      1200: {
        slidesPerView: 3
      }
    }
}) : null;



// Testimonial
var testimonialSlider = document.querySelector(".testimonial-slider");
var swiper2 = testimonialSlider ? new Swiper(testimonialSlider, {
    spaceBetween: 18,
    slidesPerView: 2,
    loop: false,
    speed: 1500,
    slidesPerGroup: 2,
    grabCursor: false,
    mousewheelControl: false,
    pauseOnMouseEnter: false,
    navigation: {
        nextEl: ".testimonial-button-next",
        prevEl: ".testimonial-button-prev",
    },
    breakpoints: {
      525: {
        slidesPerView: 1
      },
      809: {
        slidesPerView: 1
      },
      1200: {
        slidesPerView: 2
      }
    }
}) : null;


// Gallery
// var swiper2 = new Swiper(".gallery-slider", {
//     spaceBetween: 18,
//     slidesPerView: 4,
//     loop: true,
//     speed: 1500,
//     slidesPerGroup: 1,
//     grabCursor: false,
//     mousewheelControl: false,
//     pauseOnMouseEnter: false,
//     navigation: {
//         nextEl: ".gallery-button-next",
//         prevEl: ".gallery-button-prev",
//     },
//     breakpoints: {
//       525: {
//         slidesPerView: 1
//       },
//       768: {
//         slidesPerView: 3
//       },
//       1200: {
//         slidesPerView: 4
//       }
//     }
// });


if ($('#datetime').length) {
  // set a variable
  var today = moment().format('dddd, D MMMM, YYYY');
  
  document.querySelector('#datetime').textContent = today;
}


if ($('#current-time').length) {
  // set a variable
  var currentTime = moment().format("HH:mm");
  
  document.querySelector('#current-time').textContent = currentTime;
}

var hiddenProjectNumbers = [10, 11, 12, 13, 14, 15];

function isHiddenProjectNumber(projectNumber) {
  return hiddenProjectNumbers.indexOf(projectNumber) !== -1;
}

function getProjectMetadata(projectNumber) {
  if (projectNumber === 1) {
    return {
      title: 'Spirit Bound',
      category: 'Game Design'
    };
  }

  if (projectNumber === 2) {
    return {
      title: 'Podcast Booking Experience',
      category: 'UI/UX Design'
    };
  }

  if (projectNumber === 3) {
    return {
      title: 'Swimwear Website Concept',
      category: 'Web Design'
    };
  }

  if (projectNumber === 4) {
    return {
      title: 'Pet Care Mobile App Design',
      category: 'UI/UX Design'
    };
  }

  if (projectNumber === 5) {
    return {
      title: 'ITML Institute Landing Page Redesign',
      category: 'UI/UX Design'
    };
  }

  if (projectNumber === 6) {
    return {
      title: 'Stylized Circus Environment',
      category: '3D Design'
    };
  }

  if (projectNumber === 7) {
    return {
      title: 'Holistic Coaching Landing Page Design',
      category: 'UI/UX Design'
    };
  }

  if (projectNumber === 8) {
    return {
      title: 'Animated Infographic Video',
      category: 'Motion Graphics'
    };
  }

  if (projectNumber === 9) {
    return {
      title: 'Project 9 — Spirit Bound Copy',
      category: 'Placeholder · Game Design'
    };
  }

  var lastTwoDigits = projectNumber % 100;
  var suffix = lastTwoDigits >= 11 && lastTwoDigits <= 13
    ? 'th'
    : ({ 1: 'st', 2: 'nd', 3: 'rd' }[projectNumber % 10] || 'th');

  return {
    title: projectNumber + suffix + ' Project',
    category: 'Web Development'
  };
}

function getProjectLabel(projectNumber) {
  return getProjectMetadata(projectNumber).title;
}

function getProjectImage(projectNumber) {
  if (projectNumber === 1) {
    return 'https://pub-dd5b24c34c3b4eed838f8b9eaa2c9873.r2.dev/project-1-v1.webp';
  }

  if (projectNumber === 5) {
    return 'https://pub-dd5b24c34c3b4eed838f8b9eaa2c9873.r2.dev/landing%20page%20redesign%20thubmnail.jpg';
  }

  if (projectNumber === 6) {
    return 'https://pub-dd5b24c34c3b4eed838f8b9eaa2c9873.r2.dev/circus-hero-img3.jpg';
  }

  if (projectNumber === 7) {
    return 'https://pub-dd5b24c34c3b4eed838f8b9eaa2c9873.r2.dev/hero-bhs-img-3.jpg';
  }

  if (projectNumber === 8) {
    return 'https://pub-dd5b24c34c3b4eed838f8b9eaa2c9873.r2.dev/thubmnail-video-project.jpg';
  }

  if (projectNumber === 9) {
    return 'https://pub-dd5b24c34c3b4eed838f8b9eaa2c9873.r2.dev/project-1-v1.webp';
  }

  return 'https://pub-dd5b24c34c3b4eed838f8b9eaa2c9873.r2.dev/project-' + projectNumber + '.webp';
}

function getProjectThumbnail(projectNumber) {
  if (projectNumber === 1) {
    return 'https://pub-dd5b24c34c3b4eed838f8b9eaa2c9873.r2.dev/spirit-bounf-thubmnail%20portfolio.jpg';
  }

  if (projectNumber === 2) {
    return 'https://pub-dd5b24c34c3b4eed838f8b9eaa2c9873.r2.dev/2v2-project-2.webp';
  }

  if (projectNumber === 3) {
    return 'https://pub-dd5b24c34c3b4eed838f8b9eaa2c9873.r2.dev/v3project-3.webp';
  }

  if (projectNumber === 4) {
    return 'https://pub-dd5b24c34c3b4eed838f8b9eaa2c9873.r2.dev/petpapl-editable%20thubmnail%20portfolio.jpg';
  }

  if (projectNumber === 6) {
    return 'https://pub-dd5b24c34c3b4eed838f8b9eaa2c9873.r2.dev/circus-thumbnail.jpg';
  }

  if (projectNumber === 7) {
    return 'https://pub-dd5b24c34c3b4eed838f8b9eaa2c9873.r2.dev/bhs-thubmnail.jpg';
  }

  if (projectNumber === 8) {
    return 'https://pub-dd5b24c34c3b4eed838f8b9eaa2c9873.r2.dev/thubmnail-video-project.jpg';
  }

  if (projectNumber === 9) {
    return 'https://pub-dd5b24c34c3b4eed838f8b9eaa2c9873.r2.dev/spirit-bounf-thubmnail%20portfolio.jpg';
  }

  return getProjectImage(projectNumber);
}

document.querySelectorAll('.projects-page .project-slider-box, .project-slider .project-slider-box').forEach(function(card) {
  var rawProjectId = card.getAttribute('data-project-id');
  var projectNumber = rawProjectId !== null && rawProjectId !== '' ? Number(rawProjectId) : NaN;
  if (!Number.isInteger(projectNumber) || projectNumber < 1 || projectNumber > 15 || isHiddenProjectNumber(projectNumber)) {
    card.hidden = true;
    return;
  }

  card.hidden = false;

  var projectMetadata = getProjectMetadata(projectNumber);
  var projectTitle = card.querySelector('.project-content h3');
  var projectCategory = card.querySelector('.project-content p');
  var projectImage = card.querySelector('.project-img img');

  if (projectTitle) {
    projectTitle.textContent = projectMetadata.title;
  }

  if (projectCategory) {
    projectCategory.textContent = projectMetadata.category;
  }

  if (projectImage) {
    projectImage.src = getProjectThumbnail(projectNumber);
    projectImage.alt = projectMetadata.title;
  }

  card.querySelectorAll('a[href^="project-detail.html"]').forEach(function(link) {
    link.href = 'project-detail.html?project=' + projectNumber;
  });
});

document.querySelectorAll('.project-slider .swiper-slide').forEach(function(slide) {
  var slideCards = slide.querySelectorAll('.project-slider-box');
  slide.hidden = Array.prototype.every.call(slideCards, function(card) {
    return card.hidden;
  });
});

if (swiper) {
  swiper.update();
}

var projectDetailTitle = document.querySelector('#project-detail-title');
if (projectDetailTitle) {
  var requestedProject = Number(new URLSearchParams(window.location.search).get('project'));
  var projectNumber = Number.isInteger(requestedProject) && requestedProject >= 1 && requestedProject <= 15 && !isHiddenProjectNumber(requestedProject)
    ? requestedProject
    : 1;
  var projectMetadata = getProjectMetadata(projectNumber);

  document.title = 'Isabel Pena - ' + projectMetadata.title;
  projectDetailTitle.textContent = projectMetadata.title;
  document.querySelector('#project-detail-name').textContent = projectMetadata.title;

  var projectCategoryLabel = document.querySelector('.project-detail-top.non-spirit-bound-only .project-top-content span');
  if (projectCategoryLabel) {
    projectCategoryLabel.textContent = projectMetadata.category;
  }

  document.querySelectorAll('.project-two-only').forEach(function(content) {
    content.hidden = projectNumber !== 2;
  });
  document.querySelectorAll('.project-three-only').forEach(function(content) {
    content.hidden = projectNumber !== 3;
  });
  document.querySelectorAll('.project-four-only').forEach(function(content) {
    content.hidden = projectNumber !== 4;
  });
  document.querySelectorAll('.project-five-only').forEach(function(content) {
    content.hidden = projectNumber !== 5;
  });
  document.querySelectorAll('.project-six-only').forEach(function(content) {
    content.hidden = projectNumber !== 6;
  });
  document.querySelectorAll('.project-seven-only').forEach(function(content) {
    content.hidden = projectNumber !== 7;
  });
  document.querySelectorAll('.project-eight-only').forEach(function(content) {
    content.hidden = projectNumber !== 8;
  });
  document.querySelectorAll('.project-nine-only').forEach(function(content) {
    content.hidden = projectNumber !== 9;
  });
  document.querySelectorAll('.project-default-title-only').forEach(function(content) {
    content.hidden = projectNumber === 4;
  });
  document.querySelectorAll('.project-default-metadata-only').forEach(function(content) {
    content.hidden = projectNumber === 2 || projectNumber === 3 || projectNumber === 4 || projectNumber === 5 || projectNumber === 6 || projectNumber === 7 || projectNumber === 8 || projectNumber === 9;
  });
  var nonSpiritHero = document.querySelector('.project-details-hero-wrap.non-spirit-bound-only .project-detail-default-hero');
  var nonSpiritHeroImage = nonSpiritHero && nonSpiritHero.querySelector('img');
  if (nonSpiritHeroImage) {
    nonSpiritHeroImage.src = getProjectImage(projectNumber);
    nonSpiritHeroImage.alt = projectMetadata.title;
    nonSpiritHero.hidden = projectNumber === 2 || projectNumber === 3 || projectNumber === 4 || projectNumber === 5 || projectNumber === 8 || projectNumber === 9;
  }

  var podcastHeroVideoPair = document.querySelector('.podcast-hero-video-pair');
  if (podcastHeroVideoPair) {
    podcastHeroVideoPair.hidden = projectNumber !== 2;
  }

  var swimwearSiteScreen = document.querySelector('.swimwear-site-screen');
  var swimwearSiteFrame = swimwearSiteScreen && swimwearSiteScreen.querySelector('iframe');
  if (swimwearSiteScreen && swimwearSiteFrame) {
    var swimwearSiteDocument = swimwearSiteScreen.querySelector('.swimwear-site-document');
    var fitSwimwearSite = function() {
      var frameDocument = swimwearSiteFrame.contentDocument;
      if (!frameDocument || !frameDocument.documentElement || !swimwearSiteScreen.clientWidth) {
        return;
      }

      var frameWidth = 1000;
      var scale = swimwearSiteScreen.clientWidth / frameWidth;
      var contentHeight = frameDocument.body
        ? frameDocument.body.scrollHeight
        : frameDocument.documentElement.scrollHeight;

      frameDocument.documentElement.style.overflowX = 'hidden';
      swimwearSiteFrame.style.width = frameWidth + 'px';
      swimwearSiteFrame.style.height = contentHeight + 'px';
      swimwearSiteFrame.style.transform = 'scale(' + scale + ')';
      swimwearSiteDocument.style.height = contentHeight * scale + 'px';
    };

    swimwearSiteFrame.addEventListener('load', fitSwimwearSite);
    new ResizeObserver(fitSwimwearSite).observe(swimwearSiteScreen);
    if (swimwearSiteFrame.contentDocument.readyState === 'complete') {
      fitSwimwearSite();
    }
  }

  var fullVideo = document.getElementById('project8-full-video');
  var fullVideoWrapper = document.querySelector('.project-eight-video-wrapper');
  var playPauseBtn = document.querySelector('.video-play-pause-btn');

  if (fullVideo && playPauseBtn) {
    var toggleFullVideo = function() {
      if (fullVideo.paused || fullVideo.ended) {
        fullVideo.play();
      } else {
        fullVideo.pause();
      }
    };

    playPauseBtn.addEventListener('click', function(e) {
      e.stopPropagation();
      toggleFullVideo();
    });

    fullVideo.addEventListener('play', function() {
      if (fullVideoWrapper) {
        fullVideoWrapper.classList.add('is-playing');
      }
      playPauseBtn.innerHTML = '<i class="las la-pause"></i>';
      playPauseBtn.setAttribute('aria-label', 'Pause video');
    });

    fullVideo.addEventListener('pause', function() {
      if (fullVideoWrapper) {
        fullVideoWrapper.classList.remove('is-playing');
      }
      playPauseBtn.innerHTML = '<i class="las la-play"></i>';
      playPauseBtn.setAttribute('aria-label', 'Play video');
    });

    fullVideo.addEventListener('ended', function() {
      if (fullVideoWrapper) {
        fullVideoWrapper.classList.remove('is-playing');
      }
      playPauseBtn.innerHTML = '<i class="las la-play"></i>';
      playPauseBtn.setAttribute('aria-label', 'Play video');
    });
  }

  document.querySelectorAll('.spirit-bound-only').forEach(function(section) {
    section.hidden = projectNumber !== 1;
  });
  document.querySelectorAll('.non-spirit-bound-only').forEach(function(section) {
    section.hidden = projectNumber === 1 || projectNumber === 9;
  });
  document.querySelectorAll('.project-three-only').forEach(function(content) {
    content.hidden = projectNumber !== 3;
  });
  document.querySelectorAll('.project-two-only').forEach(function(content) {
    content.hidden = projectNumber !== 2;
  });
  document.querySelectorAll('.project-four-only').forEach(function(content) {
    content.hidden = projectNumber !== 4;
  });
  document.querySelectorAll('.placeholder-default-only').forEach(function(content) {
    content.hidden = projectNumber >= 1 && projectNumber <= 9;
  });

  var relatedProjectCards = document.querySelectorAll('.project-detail-page .project-area .project-col-3 .project-slider-box');
  if (relatedProjectCards.length) {
    var availableProjects = [9, 1, 2, 3, 4, 5, 6, 7, 8]
      .filter(function(candidateProject) {
        return candidateProject !== projectNumber && !isHiddenProjectNumber(candidateProject);
      });

    for (var shuffleIndex = availableProjects.length - 1; shuffleIndex > 0; shuffleIndex--) {
      var swapIndex = Math.floor(Math.random() * (shuffleIndex + 1));
      var projectToSwap = availableProjects[shuffleIndex];
      availableProjects[shuffleIndex] = availableProjects[swapIndex];
      availableProjects[swapIndex] = projectToSwap;
    }

    relatedProjectCards.forEach(function(card, index) {
      var relatedProjectNumber = availableProjects[index];
      if (relatedProjectNumber === undefined) {
        card.hidden = true;
        return;
      }

      card.hidden = false;
      card.setAttribute('data-project-id', relatedProjectNumber);
      var relatedProjectMetadata = getProjectMetadata(relatedProjectNumber);
      var projectImage = card.querySelector('.project-img img');

      card.querySelector('.project-content h3').textContent = relatedProjectMetadata.title;
      card.querySelector('.project-content p').textContent = relatedProjectMetadata.category;
      projectImage.src = getProjectThumbnail(relatedProjectNumber);
      projectImage.alt = relatedProjectMetadata.title;

      card.querySelectorAll('a').forEach(function(link) {
        link.href = 'project-detail.html?project=' + relatedProjectNumber;
      });
    });
  }
}

const humbergMenu = document.querySelector('.humberg-menu');
const sidebarMenu = document.querySelector('.sticky-sidebar');

humbergMenu.addEventListener('click', function() {
  sidebarMenu.classList.toggle('active-nav');
});
