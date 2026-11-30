-- Additive: qualification details sent by the enquiry form and the price estimator.
alter table public.project_enquiries
 add column if not exists organisation text not null default '' check (char_length(organisation) <= 160),
 add column if not exists phone text not null default '' check (char_length(phone) <= 40),
 add column if not exists budget text not null default '' check (budget in ('','lt2','2-5','5-10','10-20','gt20')),
 add column if not exists estimate text not null default '' check (char_length(estimate) <= 20);
