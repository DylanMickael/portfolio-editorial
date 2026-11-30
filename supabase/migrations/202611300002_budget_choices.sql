-- Budget choices follow the new price bracket. Earlier values stay valid, no row is changed.
alter table public.project_enquiries drop constraint if exists project_enquiries_budget_check;
alter table public.project_enquiries add constraint project_enquiries_budget_check
 check (budget in ('','lt2','2-5','5-10','10-20','gt20','lt700k','700k-1m','1m-2m','gt2m'));
