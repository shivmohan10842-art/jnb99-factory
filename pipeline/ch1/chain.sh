cd ~/handoff/jnb99_pipeline/ch1
touch /tmp/done.txt
for n in N10 N11 N12 N13 N3 N1 N2 N4 N5 N6 N7 N8 N9; do
  grep -qx $n /tmp/done.txt && continue
  nice -n 5 python3 -I engine.py $n full > /tmp/r_$n.log 2>&1 && python3 -I mix.py $n >> /tmp/r_$n.log 2>&1 && echo $n >> /tmp/done.txt
  echo "$n finished $(date +%H:%M)" >> /tmp/chain.log
done
