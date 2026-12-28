create table users(id serial primary key,email text unique not null,password_hash text not null,role text not null check(role in('owner','staff','customer')));
create table products(id text primary key,name text not null,metal text,kind text,grams numeric check(grams>0),purity text,price_toman bigint check(price_toman>=0),stock int not null default 0 check(stock>=0),description text);
create table orders(id serial primary key,user_id int references users,status text not null default 'pending',created_at timestamptz default now());
create table order_items(order_id int references orders,product_id text references products,qty int check(qty>0),price_toman bigint not null);
create table price_history(code text,price_toman bigint,at timestamptz default now(),primary key(code,at));
create table inquiries(id serial primary key,name text,phone text,message text not null,created_at timestamptz default now());
