// ===== GAME COMPONENTS DATA =====
const gameComponents = [
    {
        id: 1,
        name: "Violet",
        img: "./character/violet1.png",
        img2: "./people/violet1.png",
        description: "Violet là người bí ẩn, trầm lặng và kín đáo. Cô ít nói nhưng luôn quan sát mọi thứ rất sâu sắc.",
        skill: "Thôi miên",
        effect: " <strong>Kỹ Năng Đặc Biệt: Thôi miên</strong><br>Từ nhỏ, Violet đã bị ám ảnh bởi chiếc đồng hồ cát và những hạt cát rơi đều đặn. Trong những lần lặng im quan sát, cô vô tình đánh thức năng lực thôi miên của mình. Theo thời gian, Violet học cách dùng đồng hồ cát để điều khiển ý thức người khác, biến sự tĩnh lặng ấy thành sức mạnh trong trận đấu."
    },
    {
        id: 2,
        name: "Violet",
        img: "./character/violet2.png",
        img2: "./people/violet2.png",
        description: "Violet là người bí ẩn, trầm lặng và kín đáo. Cô ít nói nhưng luôn quan sát mọi thứ rất sâu sắc.",
        skill: "Nghệ thuật sao chép ",
        effect: " <strong>Kỹ Năng Đặc Biệt: Nghệ thuật sao chép </strong><br>Tương truyền rằng trong một ván đấu nơi thời gian gần như ngừng lại, Violet đã thôi miên đối thủ đến mức họ buộc phải úp bài. Ở khoảnh khắc ấy, sức mạnh chưa kịp tan biến đã lơ lửng quanh cô như những mảnh ký ức rời rạc. Dưới ánh cát chảy trong chiếc đồng hồ quen thuộc, Violet lần đầu chạm vào dư âm đó. Kỹ năng của đối thủ phản hồi, hòa vào ý thức của cô trong chốc lát. Từ đó, Nghệ Thuật Sao Chép ra đời — chỉ thức tỉnh khi khi quyền năng của đối thủ chưa kịp tan vào hư không."
    },
    {
        id: 3,
        name: "Rose",
        img: "./character/rose1.png",
        img2: "./people/rose1.png",
        description: "Mang màu đỏ rực rỡ như ngọn lửa. Cô nhiệt huyết, vui vẻ và luôn tràn đầy năng lượng.",
        skill: "Chơi công bằng",
        effect: " <strong>Kỹ Năng Đặc Biệt: Chơi công bằng</strong><br>Rose nhận ra rằng bạo lực thường bắt đầu từ sự chênh lệch lợi thế. Khi một người bị dồn ép bởi quá nhiều trang bị, cô buộc tất cả phải đặt lợi thế xuống ngang nhau. Từ đó, Rose tạo ra luật “Chơi công bằng”, nơi mọi người chơi đều phải bỏ đi một trang bị trên tay trước khi trận đấu tiếp tục."
    },
    {
        id: 4,
        name: "Rose",
        img: "./character/rose2.png",
        img2: "./people/rose2.png",
        description: "Mang màu đỏ rực rỡ như ngọn lửa. Cô nhiệt huyết, vui vẻ và luôn tràn đầy năng lượng.",
        skill: "Quyết định kỷ luật",
        effect: " <strong>Kỹ Năng Đặc Biệt: Quyết định kỷ luật</strong><br>Có những trường hợp công bằng thôi là chưa đủ. Khi một người chơi lạm dụng quyền năng của nhân vật để áp đảo kẻ khác, Rose đứng ra đưa ra quyết định kỷ luật, tạm thời vô hiệu hóa kỹ năng nhân vật của một người chơi bất kỳ. Đó là cách Rose chấm dứt bạo lực mà không cần leo thang xung đột."
    },
    {
        id: 5,
        name: "Amber",
        img: "./character/amber1.png",
        img2: "./people/amber1.png",
        description: "Amber dịu dàng như ánh hoàng hôn. Anh mang tính cách ấm áp, thấu hiểu và kết nối mọi người.",
        skill: "Siêu sao ngoại hạng",
        effect: " <strong>Kỹ Năng Đặc Biệt: Siêu sao ngoại hạng</strong><br>Từ lâu, Amber đã quen với việc quan sát và phân tích những gì vừa xảy ra thay vì hành động vội vàng. Chính thói quen đó giúp anh nắm bắt được “dư chấn” của các trang bị đã dùng, và chuyển hóa chúng thành sức mạnh."
    },
    {
        id: 6,
        name: "Amber",
        img: "./character/amber2.png",
        img2: "./people/amber2.png",
        description: "Amber dịu dàng như ánh hoàng hôn. Anh mang tính cách ấm áp, thấu hiểu và kết nối mọi người.",
        skill: "Trò này hơi 'Đắng'",
        effect: " <strong>Kỹ Năng Đặc Biệt: Trò này hơi 'Đắng'</strong><br>Amber không cần bàn hay nghi thức cầu kỳ. Anh chỉ cầm một tách trà ấm, ánh mắt hạ xuống, lặng lẽ quan sát ván đấu đang diễn ra. Trong khoảnh khắc ấy, anh chọn đúng người cần được dẫn dắt và trao cho họ một hiệu ứng hỗ trợ duy nhất, đủ để xoay chuyển tình thế mà không làm xáo trộn trật tự."
    },
    {
        id: 7,
        name: "Jade",
        img: "./character/jade1.png",
        img2: "./people/jade1.png",
        description: "Cô rất giỏi các môn năng khiếu đặc biệt là ca hát, nhảy múa, cô luôn sáng tạo và thích nghi với mọi lĩnh vực. ",
        skill: "Năng khiếu bẩm sinh",
        effect: " <strong>Kỹ Năng Đặc Biệt: Năng khiếu bẩm sinh</strong><br>Jade từ nhỏ đã thử rất nhiều thứ: vẽ, nhảy, chơi trò logic, cả những trò cần may mắn. Giống như một siêu trộm Kid, cô chỉ cần một cú xoay tay là có thể “đánh tráo” vận may, biến mặt xí ngầu thành con số mình muốn, như thể mọi kết quả đã được chuẩn bị sẵn từ trước."
    },
    {
        id: 8,
        name: "Jade",
        img: "./character/jade2.png",
        img2: "./people/jade2.png",
        description: "Cô rất giỏi các môn năng khiếu đặc biệt là ca hát, nhảy muae, cô luôn sáng tạo và thích nghi với mọi lĩnh vực. ",
        skill: "Hào quang dịch chuyển",
        effect: " <strong>Kỹ Năng Đặc Biệt: Hào quang dịch chuyển</strong><br>Bằng khả năng múa ba lê nhẹ như không trọng lực, Jade biến cú xoay người thành một hào quang dịch chuyển. Trong khoảnh khắc bị dồn ép, vũ điệu ấy che khuất hoàn toàn vị trí của cô và những người cần được bảo vệ. Khi vòng xoay kết thúc, Jade đã đưa họ rời khỏi điểm nguy hiểm, xuất hiện ở một khu vực an toàn trước khi bất kỳ tổn thương nào kịp xảy ra."
    },
    {
        id: 9,
        name: "Joy",
        img: "./character/joy1.png",
        img2: "./people/joy1.png",
        description: "Joy giống như ánh nắng ban mai – lạc quan, hồn nhiên và tràn đầy niềm tin.",
        skill: "Năng lượng bảo hộ",
        effect: " <strong>Kỹ Năng Đặc Biệt: Năng lượng bảo hộ</strong><br>Tương truyền rằng Joy thức tỉnh sức mạnh của mình trong những lần đứng ra che chở cho kẻ yếu trước bạo lực học đường. Mong muốn bảo vệ và khát khao tự do đã tạo nên nguồn năng lượng không thể xâm phạm quanh anh. Từ đó, sức mạnh của Joy không chỉ để chiến thắng, mà để không ai bị ép buộc hay tổn thương thêm lần nữa."
    },
    {
        id: 10,
        name: "Joy",
        img: "./character/joy2.png",
        img2: "./people/joy2.png",
        description: "Joy giống như ánh nắng ban mai – lạc quan, hồn nhiên và tràn đày niềm tin.",
        skill: "Tự do làm điều mình muốn",
        effect: " <strong>Kỹ Năng Đặc Biệt: Tự do làm điều mình muốn</strong><br>Khi đã không còn bị ảnh hưởng bởi bất kỳ thế lực nào, Joy nhận ra anh có thể làm lại lựa chọn của mình. Mỗi lần đổ xí ngầu lại là một lần tự quyết, mỗi bước di chuyển thêm là một lần vượt khỏi giới hạn cũ. Kỹ năng này sinh ra từ khoảnh khắc Joy hiểu rằng: tự do thật sự là được đi tiếp theo ý mình, ngay cả khi luật chơi đã tưởng như kết thúc."
    },
    {
        id: 11,
        name: "Navi",
        img: "./character/navi1.png",
        img2: "./people/navi1.png",
        description: "Navi đại diện cho sự ham học hỏi, tò mò và khám phá. Cậu luôn đặt câu hỏi “Tại sao?” và “Nếu như…?”",
        skill: "Chiến thần ngoại giao",
        effect: " <strong>Kỹ Năng Đặc Biệt: Chiến thần ngoại giao</strong><br>Hồi còn đi học, Navy hay để ý Rose – lớp trưởng mỗi khi trong lớp có chuyện. Không cần la hét hay cãi nhau, Rose chỉ nói vài câu đúng lúc là người khác tự nhường phần hơn. Navy học được rằng không phải lúc nào cũng cần mạnh tay, đôi khi nói chuyện khéo còn hiệu quả hơn. Từ đó Navy nghĩ ra cách “ngoại giao” trong ván bài: khiến đối thủ tự đưa ra 2 lá trang bị mà vẫn thấy… hợp lý."
    },
    {
        id: 12,
        name: "Navi",
        img: "./character/navi2.png",
        img2: "./people/navi2.png",
        description: "Mang màu đỏ rực rỡ như ngọn lửa. Cô nhiệt huyết, vui vẻ và luôn tràn đầy năng lượng.",
        skill: "Xoay bài",
        effect: " <strong>Kỹ Năng Đặc Biệt: Xoay bài</strong><br>Trong một ván đấu căng thẳng, Navy nhận ra mình đang giữ bộ trang bị không phù hợp với chiến thuật đang diễn ra. Thay vì chấp nhận bất lợi, Navy quyết định đổi toàn bộ trang bị với đối thủ để phá nhịp trận đấu. Quyết định liều lĩnh đó đã làm cục diện thay đổi hoàn toàn. Từ trải nghiệm này, kỹ năng Xoay bài được hình thành — dùng việc hoán đổi để lật lại thế cờ."
    },
];




const cards = [
    {
        name: "Căn tin",
        img: "./card/cantin.png"
    },
    {
        name: "cantin",
        img: "./card/clb.png"
    },
    {
        name: "cantin",
        img: "./card/hoboi.png"
    },
    {
        name: "Căn tin",
        img: "./card/hoitruong.png"
    },
    {
        name: "cantin",
        img: "./card/khuvuon.png"
    },
    {
        name: "cantin",
        img: "./card/ktx.png"
    },
    {
        name: "Căn tin",
        img: "./card/nangkhieu.png"
    },
    {
        name: "cantin",
        img: "./card/nhaguixe.png"
    },
    {
        name: "cantin",
        img: "./card/nhakho.png"
    },
    {
        name: "Căn tin",
        img: "./card/phonghoc.png"
    },
    {
        name: "cantin",
        img: "./card/sanbong.png"
    },
    {
        name: "cantin",
        img: "./card/santruong.png"
    },
    {
        name: "Căn tin",
        img: "./card/thechat.png"
    },
    {
        name: "cantin",
        img: "./card/thinghiem.png"
    },
    {
        name: "cantin",
        img: "./card/thuchanh.png"
    },
    {
        name: "Căn tin",
        img: "./card/thuvien.png"
    },
    {
        name: "cantin",
        img: "./card/truonghoc.png"
    },
    {
        name: "cantin",
        img: "./card/truyenthong.png"
    },
    {
        name: "Căn tin",
        img: "./card/vpdoan.png"
    },
    {
        name: "cantin",
        img: "./card/wc.png"
    },
    {
        name: "cantin",
        img: "./card/yte.png"
    }
];


const sets = [
    {
        name: "Set 1",
        img: "./equid/502.png"
    },
    {
        name: "Set 1",
        img: "./equid/A+.png"
    },
    {
        name: "Set 1",
        img: "./equid/anhoi.png"
    },
    {
        name: "Set 1",
        img: "./equid/baoho.png"
    },
    {
        name: "Set 1",
        img: "./equid/dongbang.png"
    },
    {
        name: "Set 1",
        img: "./equid/duathan.png"
    },
    {
        name: "Set 1",
        img: "./equid/gangtay.png"
    },
    {
        name: "Set 1",
        img: "./equid/ghehoandoi.png"
    },
    {
        name: "Set 1",
        img: "./equid/giaudo.png"
    },
    {
        name: "Set 1",
        img: "./equid/giaythung.png"
    },
    {
        name: "Set 1",
        img: "./equid/hoiphuc.png"
    },
    {
        name: "Set 1",
        img: "./equid/huonghoa.png"
    },
    {
        name: "Set 1",
        img: "./equid/khoihanh.png"
    },
    {
        name: "Set 1",
        img: "./equid/matdien.png"
    },
    {
        name: "Set 1",
        img: "./equid/modebay.png"
    },
    {
        name: "Set 1",
        img: "./equid/namcham.png"
    },
    {
        name: "Set 1",
        img: "./equid/nghihe.png"
    },
    {
        name: "Set 1",
        img: "./equid/phanchieu.png"
    },
    {
        name: "Set 1",
        img: "./equid/sinhnhat.png"
    },
    {
        name: "Set 1",
        img: "./equid/thieuchay.png"
    },
    {
        name: "Set 1",
        img: "./equid/thunghang.png"
    },
    {
        name: "Set 1",
        img: "./equid/thuongbengoan.png"
    },
    {
        name: "Set 1",
        img: "./equid/tranhdoat.png"
    },
    {
        name: "Set 1",
        img: "./equid/umbala1.png"
    },
    {
        name: "Set 1",
        img: "./equid/umbala2.png"
    },
    {
        name: "Set 1",
        img: "./equid/umbala3.png"
    },
    {
        name: "Set 1",
        img: "./equid/umbala4.png"
    },
    {
        name: "Set 1",
        img: "./equid/umbala5.png"
    },
    {
        name: "Set 1",
        img: "./equid/umbala6.png"
    },
    {
        name: "Set 1",
        img: "./equid/vantruot.png"
    },
    {
        name: "Set 1",
        img: "./equid/xnmathuat.png"
    },
];

const sections = [
    {
        name: "Setion 1",
        img: "./section/bando.png"
    },
    {
        name: "Setion 2",
        img: "./section/-1.png"
    },
    {
        name: "Setion 3",
        img: "./section/+1-removebg-preview.png"
    },
    {
        name: "Setion 4",
        img: "./section/bus.png"
    },
    {
        name: "Setion 5",
        img: "./section/hoikynang.png"
    },
    {
        name: "Setion 6",
        img: "./section/hoinhom.png"
    },
    ,
    {
        name: "Setion 7",
        img: "./section/honloan.png"
    },
    ,
    {
        name: "Setion 8",
        img: "./section/nghihoc.png"
    },
    ,
    {
        name: "Setion 9",
        img: "./section/nhanvat.png"
    },
    ,
    {
        name: "Setion 10",
        img: "./section/totnghiep.png"
    },
    ,
    {
        name: "Setion 11",
        img: "./section/xucxac.png"
    },
];


// ===== TEAM MEMBERS DATA =====
const teamMembers = [
    {
        name: "Đinh Quốc Trương",
        role: "Illustrator/ Graphic designer",
        icon: "👨‍💼",
        img: "./team/truong.jpg"
    },
    {
        name: "Nguyễn Hương Sen",
        role: "Illustrator/ Graphic designer",
        img: "./team/sen.png",
        icon: "👩‍🎨"
    },
    {
        name: "Nguyễn Huỳnh Quang Vương",
        role: "Hỗ Trợ Kỹ Thuật",
        img: "./team/v6.jpg",
        icon: "👨‍💻"
    },
    {
        name: "Nguyễn Quốc Việt",
        role: "Hỗ Trợ Kỹ Thuật",
        img: "./team/vi.jpg",
        icon: "👨‍💻"
    },
    {
        name: "Trần Anh Tú",
        role: "Nhà sáng tạo nội dung",
        img: "./team/tu.jpg",
        icon: "👨‍💻"
    }
];

// ===== NAVIGATION FUNCTIONS =====
function showPage(pageId) {
    // Remove active class from all pages
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => {
        page.classList.remove('active');
    });

    // Add active class to selected page
    const selectedPage = document.getElementById(pageId);
    if (selectedPage) {
        selectedPage.classList.add('active');
    }

    // Update active nav link
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.classList.remove('active');
    });

    // Find and activate the corresponding nav link
    const activeLink = document.querySelector(`[onclick="showPage('${pageId}')"]`);
    if (activeLink) {
        activeLink.classList.add('active');
    }

    // Load content if needed
    if (pageId === 'components') {
        loadGallery();
    }

    if (pageId === 'team') {
        loadTeam();
    }

    if (pageId === 'cards') {
        loadCard();
    }

    if (pageId === 'sets') {
        loadCard2();
    }

    if (pageId === 'others') {
        loadSection();
    }
    // Close mobile menu
    const navLinksContainer = document.getElementById('navLinks');
    if (navLinksContainer) {
        navLinksContainer.classList.remove('active');
    }

    // Smooth scroll to top
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// ===== LOAD GALLERY =====
function loadGallery() {
    const galleryGrid = document.getElementById('galleryGrid');

    if (!galleryGrid) return;

    if (galleryGrid.children.length === 0) {
        gameComponents.forEach((component, index) => {
            const card = document.createElement('div');
            card.className = 'card-item2';
            card.style.animationDelay = `${index * 0.1}s`;
            card.onclick = () => openModal(component.id);
            card.innerHTML = `
                <div class="card-image2">
                    <img src="${component.img}" alt="${component.name}" class="character-image" />
                </div>
            `

            galleryGrid.appendChild(card);
        });
    }
}


function loadCard() {
    const galleryGrid1 = document.getElementById('cardGrid'); // ID đúng

    if (!galleryGrid1) return;

    // Kiểm tra xem gallery có phần tử nào chưa, nếu chưa thì thêm phần tử mới
    if (galleryGrid1.children.length === 0) {
        cards.forEach((component, index) => {
            const card1 = document.createElement('div');
            card1.className = 'card-item2';
            card1.style.animationDelay = `${index * 0.1}s`;

            // Thêm nội dung vào thẻ card
            card1.innerHTML = `
                <div class="card-image2">
                    <img src="${component.img}" alt="${component.name}" class="character-image" />
                </div>
            `;

            galleryGrid1.appendChild(card1);
        });
    }
}

function loadCard2() {
    const galleryGrid1 = document.getElementById('cardGrid2'); // ID đúng

    if (!galleryGrid1) return;

    // Kiểm tra xem gallery có phần tử nào chưa, nếu chưa thì thêm phần tử mới
    if (galleryGrid1.children.length === 0) {
        sets.forEach((component, index) => {
            const card1 = document.createElement('div');
            card1.className = 'card-item2';
            card1.style.animationDelay = `${index * 0.1}s`;

            // Thêm nội dung vào thẻ card
            card1.innerHTML = `
                <div class="card-image2">
                    <img src="${component.img}" alt="${component.name}" class="character-image" />
                </div>
            `;

            galleryGrid1.appendChild(card1);
        });
    }
}


// ===== LOAD TEAM =====
function loadTeam() {
    const teamGrid = document.getElementById('teamGrid');

    if (!teamGrid) return;

    if (teamGrid.children.length === 0) {
        teamMembers.forEach((member, index) => {
            const memberCard = document.createElement('div');
            memberCard.className = 'team-member';
            memberCard.style.animationDelay = `${index * 0.1}s`;

            memberCard.innerHTML = `
                <img src="${member.img}" alt="${member.name}" class="team-image" />
                <div class="member-info">
                    <h3>${member.name}</h3>
                    <p>${member.role}</p>
                </div>
            `;

            teamGrid.appendChild(memberCard);
        });
    }
}




// ===== MODAL FUNCTIONS =====
function openModal(componentId) {
    const component = gameComponents.find(c => c.id === componentId);
    if (!component) return;

    document.getElementById('modalImage').src = component.img2;  // Hiển thị ảnh nhân vật
    document.getElementById('modalImage').alt = component.name;  // Đặt alt cho ảnh
    document.getElementById('modalTitle').textContent = component.name + " - " + component.skill;  // Hiển thị tên nhân vật
    document.getElementById('modalDescription').textContent = component.description;  // Hiển thị mô tả

    document.getElementById('modalEffect').innerHTML = `
        ${component.effect}
    `;

    const modal = document.getElementById('componentModal');
    modal.classList.add('show');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    const modal = document.getElementById('componentModal');
    modal.classList.remove('show');

    // Restore body scroll
    document.body.style.overflow = '';
}

// Close modal when clicking outside
window.onclick = function (event) {
    const modal = document.getElementById('componentModal');
    if (event.target === modal) {
        closeModal();
    }
}

// Close modal with Escape key
document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') {
        closeModal();
    }
});

// ===== FORM SUBMISSION =====
function handleSubmit(event) {
    event.preventDefault();

    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;

    // Show success message
    alert(`Cảm ơn ${name}! Chúng tôi đã nhận được tin nhắn của bạn và sẽ liên hệ với bạn qua email ${email} sớm nhất có thể.`);

    // Reset form
    event.target.reset();
}

// ===== HAMBURGER MENU =====
function initHamburgerMenu() {
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');

    if (!hamburger || !navLinks) return;

    hamburger.addEventListener('click', function () {
        navLinks.classList.toggle('active');
        hamburger.classList.toggle('active');
    });

    // Close menu when clicking on a link
    const links = navLinks.querySelectorAll('a');
    links.forEach(link => {
        link.addEventListener('click', function () {
            navLinks.classList.remove('active');
            hamburger.classList.remove('active');
        });
    });

    // Close menu when clicking outside
    document.addEventListener('click', function (event) {
        if (!hamburger.contains(event.target) && !navLinks.contains(event.target)) {
            navLinks.classList.remove('active');
            hamburger.classList.remove('active');
        }
    });
}

// ===== SCROLL ANIMATIONS =====
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe elements with animation
    const animatedElements = document.querySelectorAll('.feature-card, .about-card, .card-item, .rule-card, .team-member');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// ===== NAVBAR SCROLL EFFECT =====
function initNavbarScroll() {
    const header = document.querySelector('.header');
    if (!header) return;

    let lastScroll = 0;

    window.addEventListener('scroll', function () {
        const currentScroll = window.pageYOffset;

        if (currentScroll > 100) {
            header.style.boxShadow = '0 4px 16px rgba(0, 0, 0, 0.1)';
        } else {
            header.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.08)';
        }

        lastScroll = currentScroll;
    });
}

// ===== INITIALIZE ON LOAD =====
document.addEventListener('DOMContentLoaded', function () {
    // Initialize hamburger menu
    initHamburgerMenu();

    // Initialize scroll animations
    initScrollAnimations();

    // Initialize navbar scroll effect
    initNavbarScroll();

    // Load gallery if on components page
    if (document.getElementById('components').classList.contains('active')) {
        loadGallery();
    }

    if (document.getElementById('cards').classList.contains('active')) {
        loadCard();
    }

    // Load team if on team page
    if (document.getElementById('team').classList.contains('active')) {
        loadTeam();
    }

    if (document.getElementById('sets').classList.contains('active')) {
        loadTeam();
    }

    if (document.getElementById('others').classList.contains('active')) {
        loadSection();
    }


    // Add smooth scrolling to all links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});

// ===== PRELOAD ANIMATIONS =====
window.addEventListener('load', function () {
    // Add loaded class to body for any load-based animations
    document.body.classList.add('loaded');
});

