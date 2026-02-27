const formLayout = {
  menu: [
    {
      input: {
        intlLabel: {
          id: 'form.label.title',
          defaultMessage: 'Title',
        },
        name: 'title',
        type: 'text',
        required: true,
      },
      grid: {
        col: 6,
        s: 12,
      },
    },
    {
      input: {
        intlLabel: {
          id: 'form.label.slug',
          defaultMessage: 'Slug',
        },
        name: 'slug',
        type: 'text',
        required: true,
      },
      grid: {
        col: 6,
        s: 12,
      },
    },
  ],
  menuItem: {
    base: [
      {
        input: {
          intlLabel: {
            id: 'form.label.title',
            defaultMessage: 'Title',
          },
          name: 'title',
          type: 'text',
          required: true,
        },
        grid: {
          col: 12,
        },
      },
      {
        input: {
          intlLabel: {
            id: 'form.label.url',
            defaultMessage: 'URL',
          },
          name: 'url',
          type: 'text',
        },
        grid: {
          col: 12,
        },
      },
    ],
  },
};

export default formLayout;
