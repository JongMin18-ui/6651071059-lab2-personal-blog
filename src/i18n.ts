export const dict = {
  vi: {
    site: 'Sổ tay cá nhân', blog: 'Bài viết', compare: 'So sánh', from: 'Từ ngày', to: 'Đến ngày',
    reset: 'Xóa bộ lọc', results: 'bài viết', none: 'Không có bài viết trong khoảng ngày này. Hãy mở rộng khoảng ngày.',
    min: 'phút đọc', views: 'lượt xem', back: 'Về danh sách', notFound: 'Không tìm thấy bài viết này.',
    add: 'Thêm vào so sánh', remove: 'Bỏ khỏi so sánh', full: 'Tối đa 3 bài',
    compareTitle: 'So sánh bài viết', compareEmpty: 'Chọn ít nhất 2 bài ở trang danh sách để so sánh.',
    clear: 'Xóa tất cả', date: 'Ngày đăng', tag: 'Chủ đề', read: 'Thời gian đọc', switchTo: 'Chuyển sang English',
    web: 'Web', career: 'Sự nghiệp', life: 'Đời sống', tools: 'Công cụ', selected: 'đã chọn',
  },
  en: {
    site: 'Personal notebook', blog: 'Posts', compare: 'Compare', from: 'From date', to: 'To date',
    reset: 'Clear filters', results: 'posts', none: 'No posts in this date range. Widen the range.',
    min: 'min read', views: 'views', back: 'Back to list', notFound: 'This post was not found.',
    add: 'Add to compare', remove: 'Remove from compare', full: 'Max 3 posts',
    compareTitle: 'Compare posts', compareEmpty: 'Pick at least 2 posts on the list page to compare.',
    clear: 'Clear all', date: 'Published', tag: 'Topic', read: 'Reading time', switchTo: 'Chuyển sang Tiếng Việt',
    web: 'Web', career: 'Career', life: 'Life', tools: 'Tools', selected: 'selected',
  },
} as const
export type Key = keyof (typeof dict)['vi']
