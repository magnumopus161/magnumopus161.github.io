---
title: "Markdown với Mermaid"
description: "Ví dụ đơn giản về bài Markdown với sơ đồ Mermaid."
date: 2023-10-01
category: Examples
tags: [Markdown, Blogging, Mermaid]
draft: false
lang: vi
translationKey: markdown-mermaid
tldrEn: "A demo of complex Mermaid diagrams in Markdown: flowcharts, sequence, Gantt, class and state diagrams."
tldrVi: "Bài demo các loại sơ đồ Mermaid phức tạp trong Markdown: lưu đồ, trình tự, Gantt, lớp và trạng thái."
vocab:
  - { en: "flowchart", vi: "lưu đồ" }
  - { en: "sequence diagram", vi: "sơ đồ trình tự" }
  - { en: "Gantt chart", vi: "biểu đồ Gantt" }
  - { en: "class diagram", vi: "sơ đồ lớp" }
---
# Hướng dẫn đầy đủ về Markdown với sơ đồ Mermaid

Bài viết này trình bày cách tạo nhiều loại sơ đồ phức tạp bằng Mermaid trong tài liệu Markdown, bao gồm lưu đồ, sơ đồ trình tự, biểu đồ Gantt, sơ đồ lớp và sơ đồ trạng thái.

## Ví dụ lưu đồ

Lưu đồ rất phù hợp để biểu diễn quy trình hoặc các bước thuật toán.




```mermaid
graph TD
    A[Start] --> B{Condition Check}
    B -->|Yes| C[Process Step 1]
    B -->|No| D[Process Step 2]
    C --> E[Subprocess]
    D --> E
    subgraph E [Subprocess Details]
        E1[Substep 1] --> E2[Substep 2]
        E2 --> E3[Substep 3]
    end
    E --> F{Another Decision}
    F -->|Option 1| G[Result 1]
    F -->|Option 2| H[Result 2]
    F -->|Option 3| I[Result 3]
    G --> J[End]
    H --> J
    I --> J
```

## Ví dụ sơ đồ trình tự

Sơ đồ trình tự cho thấy tương tác giữa các đối tượng theo thời gian.

```mermaid
sequenceDiagram
    participant User
    participant WebApp
    participant Server
    participant Database

    User->>WebApp: Submit Login Request
    WebApp->>Server: Send Auth Request
    Server->>Database: Query User Credentials
    Database-->>Server: Return User Data
    Server-->>WebApp: Return Auth Result
    
    alt Auth Successful
        WebApp->>User: Show Welcome Page
        WebApp->>Server: Request User Data
        Server->>Database: Get User Preferences
        Database-->>Server: Return Preferences
        Server-->>WebApp: Return User Data
        WebApp->>User: Load Personalized Interface
    else Auth Failed
        WebApp->>User: Show Error Message
        WebApp->>User: Prompt Re-entry
    end
```

## Ví dụ biểu đồ Gantt

Biểu đồ Gantt hoàn hảo để hiển thị lịch trình và dòng thời gian của dự án.

```mermaid
gantt
    title Website Development Project Timeline
    dateFormat  YYYY-MM-DD
    axisFormat  %m/%d
    
    section Design Phase
    Requirements Analysis      :a1, 2023-10-01, 7d
    UI Design                 :a2, after a1, 10d
    Prototype Creation        :a3, after a2, 5d
    
    section Development Phase
    Frontend Development      :b1, 2023-10-20, 15d
    Backend Development       :b2, after a2, 18d
    Database Design           :b3, after a1, 12d
    
    section Testing Phase
    Unit Testing              :c1, after b1, 8d
    Integration Testing       :c2, after b2, 10d
    User Acceptance Testing   :c3, after c2, 7d
    
    section Deployment
    Production Deployment     :d1, after c3, 3d
    Launch                    :milestone, after d1, 0d
```

## Ví dụ sơ đồ lớp

Sơ đồ lớp cho thấy cấu trúc tĩnh của hệ thống, bao gồm các lớp, thuộc tính, phương thức và quan hệ giữa chúng.

```mermaid
classDiagram
    class User {
        +String username
        +String password
        +String email
        +Boolean active
        +login()
        +logout()
        +updateProfile()
    }
    
    class Article {
        +String title
        +String content
        +Date publishDate
        +Boolean published
        +publish()
        +edit()
        +delete()
    }
    
    class Comment {
        +String content
        +Date commentDate
        +addComment()
        +deleteComment()
    }
    
    class Category {
        +String name
        +String description
        +addArticle()
        +removeArticle()
    }
    
    User "1" -- "*" Article : writes
    User "1" -- "*" Comment : posts
    Article "1" -- "*" Comment : has
    Article "1" -- "*" Category : belongs to
```

## Ví dụ sơ đồ trạng thái

Sơ đồ trạng thái cho thấy chuỗi các trạng thái mà một đối tượng trải qua trong vòng đời của nó.

```mermaid
stateDiagram-v2
    [*] --> Draft
    
    Draft --> UnderReview : submit
    UnderReview --> Draft : reject
    UnderReview --> Approved : approve
    Approved --> Published : publish
    Published --> Archived : archive
    Published --> Draft : retract
    
    state Published {
        [*] --> Active
        Active --> Hidden : temporarily hide
        Hidden --> Active : restore
        Active --> [*]
        Hidden --> [*]
    }
    
    Archived --> [*]
```

## Ví dụ biểu đồ tròn

Biểu đồ tròn lý tưởng để hiển thị tỉ lệ và dữ liệu phần trăm.

```mermaid
pie title Website Traffic Sources Analysis
    "Search Engines" : 45.6
    "Direct Access" : 30.1
    "Social Media" : 15.3
    "Referral Links" : 6.4
    "Other Sources" : 2.6
```

## Kết luận

Mermaid là một công cụ mạnh mẽ để tạo nhiều loại sơ đồ trong tài liệu Markdown. Bài viết này đã trình bày cách dùng lưu đồ, sơ đồ trình tự, biểu đồ Gantt, sơ đồ lớp, sơ đồ trạng thái và biểu đồ tròn. Những sơ đồ này có thể giúp bạn diễn đạt các khái niệm phức tạp, quy trình và cấu trúc dữ liệu rõ ràng hơn.

Để dùng Mermaid, chỉ cần chỉ định ngôn ngữ mermaid trong một khối code và mô tả sơ đồ bằng cú pháp văn bản ngắn gọn. Mermaid sẽ tự động chuyển những mô tả đó thành các sơ đồ trực quan đẹp mắt.

Hãy thử dùng sơ đồ Mermaid trong bài viết kỹ thuật tiếp theo hoặc tài liệu dự án của bạn — chúng sẽ khiến nội dung chuyên nghiệp hơn và dễ hiểu hơn!
