alter table public.submissions
  drop constraint if exists submissions_submission_type_check;

alter table public.submissions
  add constraint submissions_submission_type_check check (
    submission_type in (
      'contact',
      'partnership',
      'sponsorship',
      'donation-enquiry',
      'food-donation',
      'resource-donation'
    )
  );
