const FRUIT_DATA = {
    // 1. Chuối
    "Chuối": {
        stage_model_path: "./my_model/stages/chuoi_model/",
        general_nutrition: ["**Kali:** 9% nhu cầu/ngày, tốt cho huyết áp.", "**Vitamin B6:** Hỗ trợ chuyển hóa.", "**Calo:** 89 kcal/100g."],
        classes: {
            "Chuối Xanh Đậm": { display_name: "Xanh (Sống)", note: "Vị chát, cứng. Cần 5-7 ngày để chín." },
            "Chuối Xanh Vàng": { display_name: "Gần Chín", note: "Bắt đầu chuyển vàng. Để nhiệt độ phòng 2-3 ngày." },
            "Chuối Vàng Đều": { display_name: "Chín Hoàn Hảo", note: "Ngọt, thơm và mềm nhất. Ăn ngay!" },
            "Chuối Nám Đen": { display_name: "Quá Chín", note: "Thịt mềm nhũn. Thích hợp làm bánh chuối." }
        }
    },
    // 2. Xoài
    "Xoài": {
        stage_model_path: "./my_model/stages/xoai_model/",
        general_nutrition: ["**Vitamin C:** 67% nhu cầu/ngày.", "**Vitamin A:** Tốt cho mắt.", "**Đường:** Cao."],
        classes: {
            "Xoài Xanh Sống": { display_name: "Xanh (Chua)", note: "Rất chua và giòn. Dùng làm gỏi xoài." },
            "Xoài Chín Hơi Xanh": { display_name: "Gần Chín", note: "Ngọt nhẹ, còn giòn. Để thêm 1-2 ngày." },
            "Xoài Chín Vàng": { display_name: "Chín Ngọt", note: "Thơm lừng, ngọt đậm. Ăn ngon nhất lúc này." },
            "Xoài Quá Chín": { display_name: "Quá Chín", note: "Thịt nhũn, có mùi men. Dùng làm sinh tố." }
        }
    },
    // 3. Thanh Long
    "Thanh Long": {
        stage_model_path: "./my_model/stages/thanhlong_model/",
        general_nutrition: ["**Calo:** Thấp (60 kcal).", "**Chất xơ:** Tốt cho tiêu hóa.", "**Sắt:** Cung cấp khoáng chất."],
        classes: {
            "Thanh Long Xanh": { display_name: "Xanh", note: "Vỏ còn xanh, vị nhạt." },
            "Thanh Long Chín Tới": { display_name: "Gần Chín", note: "Vỏ bắt đầu đỏ, tai còn xanh cứng." },
            "Thanh Long Chín Đỏ": { display_name: "Chín Đỏ", note: "Vỏ đỏ đều, căng mọng. Ngọt mát." },
            "Thanh Long Héo": { display_name: "Héo/Hỏng", note: "Vỏ nhăn nheo, tai khô. Chất lượng giảm." }
        }
    },
    // 4. Táo
    "Táo": {
        stage_model_path: "./my_model/stages/tao_model/",
        general_nutrition: ["**Pectin:** Tốt cho đường ruột.", "**Vitamin C:** Tăng miễn dịch."],
        classes: {
            "Táo Xanh/Non": { display_name: "Xanh/Chua", note: "Rất cứng, vị chua." },
            "Táo Chín Tới": { display_name: "Giòn", note: "Giòn tan, chua ngọt cân bằng." },
            "Táo Chín Đỏ": { display_name: "Chín Ngọt", note: "Màu đẹp, ngọt đậm, hương thơm rõ." },
            "Táo Héo/Nâu": { display_name: "Héo/Bột", note: "Vỏ nhăn, thịt bị bột. Nên ép nước." }
        }
    },
    // 5. Ổi
    "Ổi": {
        stage_model_path: "./my_model/stages/oi_model/",
        general_nutrition: ["**Vitamin C:** Cực khủng (Gấp 4 lần cam).", "**Chất xơ:** Rất cao."],
        classes: {
            "Ổi Xanh Cứng": { display_name: "Xanh Cứng", note: "Vị chát, rất cứng." },
            "Ổi Giòn": { display_name: "Chín Giòn", note: "Giòn, ngọt nhẹ, vỏ sáng màu. Ăn ngon nhất." },
            "Ổi Chín Mềm": { display_name: "Chín Mềm", note: "Thịt mềm, thơm nồng." },
            "Ổi Hư": { display_name: "Hư Hỏng", note: "Bị dập nát hoặc có dòi." }
        }
    },
    // 6. Dưa Hấu
    "Dưa Hấu": {
        stage_model_path: "./my_model/stages/duahau_model/",
        general_nutrition: ["**Nước:** 92% là nước.", "**Lycopene:** Chống oxy hóa."],
        classes: {
            "Dưa Hấu Non": { display_name: "Non/Nhạt", note: "Vỗ nghe tiếng đanh, cuống xanh. Ruột nhạt." },
            "Dưa Hấu Chín": { display_name: "Chín Đỏ", note: "Vỗ nghe tiếng 'bộp', cuống héo. Ruột đỏ ngọt." },
            "Dưa Hấu Hỏng": { display_name: "Úng/Hỏng", note: "Vỏ mềm, chảy nước hoặc có mùi chua." }
        }
    },
    // 7. Đu Đủ
    "Đu Đủ": {
        stage_model_path: "./my_model/stages/dudu_model/",
        general_nutrition: ["**Papain:** Enzyme tiêu hóa.", "**Beta-Carotene:** Tốt cho mắt."],
        classes: {
            "Đu Đủ Xanh": { display_name: "Xanh", note: "Cứng, nhựa trắng. Dùng nấu canh/nộm." },
            "Đu Đủ Hườm": { display_name: "Hườm", note: "Vỏ có vệt vàng. Để 1-2 ngày nữa." },
            "Đu Đủ Chín": { display_name: "Chín Vàng", note: "Vỏ vàng đều, mềm tay. Ngọt và bổ dưỡng." },
            "Đu Đủ Nẫu": { display_name: "Nẫu/Hỏng", note: "Mềm nhũn, có mùi lạ." }
        }
    },
    // 8. Cam
    "Cam": {
        stage_model_path: "./my_model/stages/cam_model/",
        general_nutrition: ["**Vitamin C:** Tăng đề kháng.", "**Kali:** Tốt cho tim."],
        classes: {
            "Cam Xanh": { display_name: "Xanh (Chua)", note: "Vỏ dày, cứng, vị chua." },
            "Cam Chín Vàng": { display_name: "Chín Mọng", note: "Vỏ mỏng, vàng óng, nhiều nước." },
            "Cam Héo/Hỏng": { display_name: "Héo/Khô", note: "Vỏ khô quắt, múi khô nước." }
        }
    },
    // 9. Dâu
    "Dâu": {
        stage_model_path: "./my_model/stages/dau_model/",
        general_nutrition: ["**Antioxidants:** Chống lão hóa.", "**Vitamin C:** Cao."],
        classes: {
            "Dâu Trắng": { display_name: "Xanh/Trắng", note: "Cứng, chua, chưa thơm." },
            "Dâu Hồng": { display_name: "Hồng", note: "Bắt đầu ngọt, còn cứng." },
            "Dâu Đỏ Mọng": { display_name: "Chín Đỏ", note: "Đỏ rực, thơm lừng, ngọt nhất." },
            "Dâu Mốc": { display_name: "Mốc/Hỏng", note: "Bị nhũn hoặc có nấm mốc." }
        }
    },
    // 10. Nho
    "Nho": {
        stage_model_path: "./my_model/stages/nho_model/",
        general_nutrition: ["**Resveratrol:** Bảo vệ tim mạch.", "**Đường:** Năng lượng."],
        classes: {
            "Nho Xanh/Chua": { display_name: "Chua/Cứng", note: "Chưa đủ độ đường, vị chát." },
            "Nho Chín": { display_name: "Chín Ngọt", note: "Căng mọng, ngọt." },
            "Nho Héo/Rụng": { display_name: "Héo/Rụng", note: "Cuống khô, quả nhăn hoặc rụng rời." }
        }
    },
    // 11. Vải
    "Vải": {
        stage_model_path: "./my_model/stages/vai_model/",
        general_nutrition: ["**Vitamin C:** Cao.", "**Đường:** Năng lượng nhanh."],
        classes: {
            "Vải Xanh": { display_name: "Chưa Chín", note: "Vỏ còn xanh, vị chua." },
            "Vải Chín Đỏ": { display_name: "Chín Đỏ", note: "Vỏ đỏ hồng, căng mọng. Ngọt và nhiều nước." },
            "Vải Khô Héo": { display_name: "Khô/Hỏng", note: "Vỏ nâu thẫm, khô cứng, có mùi men." }
        }
    },
    // 12. Mận
    "Mận": {
        stage_model_path: "./my_model/stages/man_model/",
        general_nutrition: ["**Chất xơ:** Tốt tiêu hóa.", "**Vitamin K:** Tốt cho xương."],
        classes: {
            "Mận Xanh": { display_name: "Xanh (Chát)", note: "Rất cứng, vị chua chát." },
            "Mận Hườm": { display_name: "Hườm", note: "Bắt đầu chuyển đỏ, ăn giòn." },
            "Mận Chín Đỏ": { display_name: "Chín Mọng", note: "Mềm, ngọt, nhiều nước." },
            "Mận Nẫu": { display_name: "Nẫu/Hỏng", note: "Quá mềm, dập nát." }
        }
    },
    // 13. Roi
    "Roi": {
        stage_model_path: "./my_model/stages/roi_model/",
        general_nutrition: ["**Nước:** Cao.", "**Calo:** Thấp, giảm cân."],
        classes: {
            "Roi Non": { display_name: "Non/Nhạt", note: "Màu nhạt, vị chát." },
            "Roi Tới": { display_name: "Vừa Chín", note: "Giòn, ngọt nhẹ." },
            "Roi Chín Đỏ": { display_name: "Chín Mọng", note: "Màu đậm, ngọt, nhiều nước." },
            "Roi Sâu/Hỏng": { display_name: "Sâu/Hỏng", note: "Bị mềm, thâm hoặc có sâu." }
        }
    },
    // 14. Khế
    "Khế": {
        stage_model_path: "./my_model/stages/khe_model/",
        general_nutrition: ["**Vitamin C:** Cao.", "**Axit oxalic:** Lưu ý người đau thận."],
        classes: {
            "Khế Xanh": { display_name: "Xanh (Chua)", note: "Dùng nấu canh chua." },
            "Khế Vàng": { display_name: "Chín Vàng", note: "Mọng nước, viền cánh sẫm màu. Ăn ngọt." },
            "Khế Héo": { display_name: "Héo/Hư", note: "Mềm nhũn, thâm đen." }
        }
    },
    // 15. Chanh
    "Chanh": {
        stage_model_path: "./my_model/stages/chanh_model/",
        general_nutrition: ["**Vitamin C:** Kháng khuẩn.", "**Axit Citric:** Thanh lọc."],
        classes: {
            "Chanh Non": { display_name: "Non/Khô", note: "Vỏ dày, rất ít nước." },
            "Chanh Xanh": { display_name: "Tươi Tốt", note: "Vỏ căng bóng, mọng nước, thơm." },
            "Chanh Héo": { display_name: "Héo/Vàng", note: "Vỏ vàng ố, khô nước, đắng." }
        }
    },
    // 16. Chanh Dây
    "Chanh Dây": {
        stage_model_path: "./my_model/stages/chanhday_model/",
        general_nutrition: ["**Vitamin A:** Sáng mắt.", "**Chất xơ:** Rất cao."],
        classes: {
            "Chanh Dây Xanh": { display_name: "Xanh/Trơn", note: "Vỏ trơn bóng, vị chua gắt." },
            "Chanh Dây Hơi Nhăn": { display_name: "Chín (Vỏ Nhăn)", note: "Vỏ tím sẫm, hơi nhăn. Ngọt và thơm nhất." },
            "Chanh Dây Khô": { display_name: "Khô Quắt", note: "Vỏ khô cứng, ruột khô." }
        }
    },
    // 17. Thơm (Dứa)
    "Thơm": {
        stage_model_path: "./my_model/stages/thom_model/",
        general_nutrition: ["**Bromelain:** Tiêu hóa đạm.", "**Vitamin C:** Tốt."],
        classes: {
            "Thơm Xanh": { display_name: "Xanh", note: "Mắt thơm còn xanh, rất chua." },
            "Thơm Ương": { display_name: "Ương", note: "Gốc vàng, ngọn xanh. Chua ngọt." },
            "Thơm Chín Vàng": { display_name: "Chín Vàng", note: "Vàng toàn thân, mùi thơm nồng. Ngọt." },
            "Thơm Ủng": { display_name: "Ủng/Men", note: "Mùi rượu (men), thịt nhũn." }
        }
    },
    // 18. Hành Tím
    "Hành Tím": {
        stage_model_path: "./my_model/stages/hanhtim_model/",
        general_nutrition: ["**Allicin:** Kháng sinh tự nhiên.", "**Quercetin:** Chống oxy hóa."],
        classes: {
            "Hành Tím Tươi": { display_name: "Tươi Tốt", note: "Củ cứng, vỏ khô, màu tím đẹp." },
            "Hành Tím Mọc Mầm": { display_name: "Mọc Mầm", note: "Đã mọc mầm xanh, củ bắt đầu xốp." },
            "Hành Tím Hỏng": { display_name: "Hư/Thối", note: "Mềm nhũn, chảy nước, mốc đen." }
        }
    },
    // 19. Tỏi
    "Tỏi": {
        stage_model_path: "./my_model/stages/toi_model/",
        general_nutrition: ["**Allicin:** Tăng đề kháng, trị cảm cúm."],
        classes: {
            "Tỏi Khô Tốt": { display_name: "Tươi/Khô", note: "Tép tỏi cứng, vỏ trắng khô." },
            "Tỏi Mọc Mầm": { display_name: "Mọc Mầm", note: "Mầm xanh nhú ra. Vẫn ăn được nhưng kém thơm." },
            "Tỏi Hỏng": { display_name: "Mốc/Ốp", note: "Tép tỏi bị teo (ốp) hoặc mốc đen." }
        }
    },
    // 20. Cà Rốt
    "Cà Rốt": {
        stage_model_path: "./my_model/stages/carot_model/",
        general_nutrition: ["**Vitamin A:** Sáng mắt.", "**Chất xơ:** Tốt."],
        classes: {
            "Cà Rốt Tươi": { display_name: "Tươi Cứng", note: "Củ cứng, màu cam đậm, vỏ nhẵn." },
            "Cà Rốt Héo": { display_name: "Héo Mềm", note: "Củ mềm dẻo, vỏ nhăn. Nấu vẫn được." },
            "Cà Rốt Hư": { display_name: "Thối/Nhũn", note: "Bị mềm nhũn, chảy nước nhớt." }
        }
    },
    // 21. Cà Chua
    "Cà Chua": {
        stage_model_path: "./my_model/stages/cachua_model/",
        general_nutrition: ["**Lycopene:** Tốt cho tim.", "**Vitamin C:** Cao."],
        classes: {
            "Cà Chua Xanh": { display_name: "Xanh", note: "Cứng, vị chát. Chỉ dùng nấu món cụ thể." },
            "Cà Chua Ương": { display_name: "Ương (Hồng)", note: "Bắt đầu chuyển hồng. Để 1 ngày nữa." },
            "Cà Chua Chín Đỏ": { display_name: "Chín Đỏ", note: "Đỏ đều, căng mọng. Tốt nhất cho sức khỏe." },
            "Cà Chua Nẫu": { display_name: "Nẫu/Hỏng", note: "Vỏ nhăn, mềm nhũn, chảy nước." }
        }
    },
    // 22. Dưa Leo
    "Dưa Leo": {
        stage_model_path: "./my_model/stages/dualeo_model/",
        general_nutrition: ["**Nước:** 95%.", "**Calo:** Thấp."],
        classes: {
            "Dưa Leo Tươi": { display_name: "Tươi Giòn", note: "Vỏ xanh đậm, gai sần, cứng." },
            "Dưa Leo Héo": { display_name: "Héo/Mềm", note: "Đầu quả bị mềm, vỏ nhăn." },
            "Dưa Leo Hư": { display_name: "Úng/Vàng", note: "Vỏ chuyển vàng, mềm nhũn." }
        }
    },
    // 23. Súp Lơ (Trắng)
    "Súp Lơ": {
        stage_model_path: "./my_model/stages/suplo_model/",
        general_nutrition: ["**Chất xơ:** Cao.", "**Vitamin C:** Tốt."],
        classes: {
            "Súp Lơ Tươi": { display_name: "Tươi Trắng", note: "Bông trắng tinh, cứng chắc." },
            "Súp Lơ Héo": { display_name: "Héo/Vàng", note: "Mặt bông ngả vàng, hơi mềm." },
            "Súp Lơ Hỏng": { display_name: "Mốc/Đen", note: "Có đốm đen mốc, mùi hôi." }
        }
    },
    // 24. Súp Lơ Xanh
    "Súp Lơ Xanh": {
        stage_model_path: "./my_model/stages/suploxanh_model/",
        general_nutrition: ["**Sulforaphane:** Ngừa ung thư.", "**Vitamin K:** Tốt."],
        classes: {
            "Súp Lơ Xanh Tươi": { display_name: "Tươi Xanh", note: "Bông xanh đậm, khít chặt." },
            "Súp Lơ Xanh Héo": { display_name: "Héo/Vàng", note: "Bông ngả vàng, nụ hoa bắt đầu nở." },
            "Súp Lơ Xanh Hỏng": { display_name: "Nhũn/Mốc", note: "Thân mềm nhũn, có nhớt." }
        }
    },
    // 25. Cà Tím
    "Cà Tím": {
        stage_model_path: "./my_model/stages/catim_model/",
        general_nutrition: ["**Nasunin:** Tốt cho não.", "**Chất xơ:** Cao."],
        classes: {
            "Cà Tím Tươi": { display_name: "Tươi Bóng", note: "Vỏ tím bóng loáng, căng cứng." },
            "Cà Tím Héo": { display_name: "Héo/Mềm", note: "Vỏ nhăn, ấn vào bị lún sâu." },
            "Cà Tím Hỏng": { display_name: "Thối/Nâu", note: "Thịt bên trong bị nâu đen." }
        }
    },
    // 26. Bí Đỏ
    "Bí Đỏ": {
        stage_model_path: "./my_model/stages/bido_model/",
        general_nutrition: ["**Vitamin A:** Rất cao.", "**Tốt cho mắt:**."],
        classes: {
            "Bí Đỏ Tươi Cứng": { display_name: "Tươi Cứng", note: "Vỏ cứng, cuống khô, nặng tay." },
            "Bí Đỏ Hơi Mềm Nứt": { display_name: "Mềm/Nứt", note: "Vỏ mất độ bóng, hơi mềm." },
            "Bí Đỏ Hỏng Nát": { display_name: "Thối/Mốc", note: "Bị mềm nhũn một phần, mốc trắng." }
        }
    },
    // 27. Bí Đao
    "Bí Đao": {
        stage_model_path: "./my_model/stages/bidao_model/",
        general_nutrition: ["**Thanh nhiệt:** Giải độc.", "**Nước:** Cao."],
        classes: {
            "Bí Đao Tươi": { display_name: "Tươi Tốt", note: "Vỏ xanh hoặc có phấn trắng, cứng." },
            "Bí Đao Héo": { display_name: "Héo", note: "Vỏ nhăn nheo." },
            "Bí Đao Hỏng": { display_name: "Úng/Thối", note: "Mềm nhũn, chảy nước." }
        }
    },
    // 28. Xà Lách
    "Xà Lách": {
        stage_model_path: "./my_model/stages/xalach_model/",
        general_nutrition: ["**Vitamin K:** Cao.", "**Nước:** Nhiều."],
        classes: {
            "Xà Lách Tươi": { display_name: "Tươi Xanh", note: "Lá cứng, giòn, xanh tươi." },
            "Xà Lách Héo": { display_name: "Héo/Rũ", note: "Lá mềm rũ, mất nước. Có thể ngâm nước đá." },
            "Xà Lách Hỏng": { display_name: "Úng/Nát", note: "Lá chuyển vàng, nhớt, nát." }
        }
    },
    // 29. Bắp Cải
    "Bắp Cải": {
        stage_model_path: "./my_model/stages/bapcai_model/",
        general_nutrition: ["**Vitamin K & C:** Rất cao.", "**Chất xơ:** Dồi dào."],
        classes: {
            "Bắp Cải Tươi Cứng": { display_name: "Tươi Cứng", note: "Búp cuốn chặt và nặng tay." },
            "Bắp Cải Héo Mềm": { display_name: "Héo/Mềm", note: "Lá bên ngoài bị mềm, búp lỏng lẻo." },
            "Bắp Cải Hỏng Nát": { display_name: "Úng/Nát", note: "Đốm nâu đen, lá nhũn, mùi hôi." }
        }
    }
};